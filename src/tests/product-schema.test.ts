import { describe, expect, it } from 'vitest';
import { productSchema } from '../validation/schemas';
import { mapProductRecord, publicProduct } from '../lib/products';

const validProduct = {
  name: 'Aluminium casement window',
  size: '1200mm x 1200mm',
  width: 1.2,
  length: 1.2,
  kind: 'sheet',
  price: '',
  unitName: 'window',
};

describe('productSchema', () => {
  it('accepts a product with price on request and applies catalog defaults', () => {
    const product = productSchema.parse(validProduct);

    expect(product.price).toBeNull();
    expect(product.galleryImages).toEqual([]);
    expect(product.installationVideos).toEqual([]);
    expect(product.specifications).toEqual([]);
    expect(product.active).toBe(true);
    expect(product.featured).toBe(false);
    expect(product.sortOrder).toBe(0);
  });

  it('rejects invalid dimensions and non-positive thickness', () => {
    expect(() => productSchema.parse({ ...validProduct, width: 0 })).toThrow();
    expect(() => productSchema.parse({ ...validProduct, thicknessMm: 0 })).toThrow();
  });

  it('accepts product, installation, and customer gallery images with specifications and video links', () => {
    const product = productSchema.parse({
      ...validProduct,
      galleryImages: [{
        url: 'https://res.cloudinary.com/example/image/upload/product.jpg',
        publicId: 'products/product',
        alt: 'Installed casement window',
        category: 'customer',
        caption: 'Customer living-room installation',
      }],
      installationVideos: ['https://youtu.be/installation123'],
      specifications: [{ name: 'Finish', value: 'Polished' }],
    });

    expect(product.galleryImages[0].category).toBe('customer');
    expect(product.installationVideos).toEqual(['https://youtu.be/installation123']);
    expect(product.specifications[0]).toEqual({ name: 'Finish', value: 'Polished' });
  });

  it('rejects unsupported installation-video hosts and oversized galleries', () => {
    expect(() => productSchema.parse({
      ...validProduct,
      installationVideos: ['https://example.com/installation'],
    })).toThrow();
    expect(() => productSchema.parse({
      ...validProduct,
      galleryImages: Array.from({ length: 25 }, () => ({
        url: 'https://res.cloudinary.com/example/image/upload/product.jpg',
      })),
    })).toThrow();
  });

  it('requires secure image URLs', () => {
    expect(() => productSchema.parse({
      ...validProduct,
      galleryImages: [{ url: 'http://example.com/product.jpg' }],
    })).toThrow();
  });
});

describe('product record mapping', () => {
  const legacyRecord = {
    id: 'aluminium-casement-window-1200x1200',
    name: 'Aluminium casement window',
    size: '1200mm x 1200mm',
    width_m: 1.2,
    length_m: 1.2,
    kind: 'sheet',
    price: 30000,
    unit_name: 'window',
    active: true,
    featured: false,
    sort_order: 0,
    updated_at: '2026-01-01T00:00:00.000Z',
  };

  it('keeps legacy rows valid and omits Cloudinary public IDs from public products', () => {
    const product = mapProductRecord({
      ...legacyRecord,
      image_url: 'https://res.cloudinary.com/example/image/upload/product.jpg',
      image_public_id: 'products/product',
      gallery_images: [{
        url: 'https://res.cloudinary.com/example/image/upload/product.jpg',
        publicId: 'products/product',
        alt: 'Casement window',
        category: 'product',
        caption: '',
      }],
      installation_videos: ['https://youtu.be/installation123'],
      specifications: [{ name: 'Finish', value: 'Polished' }],
    });
    const publicRecord = publicProduct(product);

    expect(mapProductRecord(legacyRecord).galleryImages).toEqual([]);
    expect(publicRecord.galleryImages[0]).toEqual({
      url: 'https://res.cloudinary.com/example/image/upload/product.jpg',
      alt: 'Casement window',
      category: 'product',
      caption: '',
    });
    expect(publicRecord.galleryImages[0]).not.toHaveProperty('publicId');
    expect(publicRecord).not.toHaveProperty('imagePublicId');
  });
});
