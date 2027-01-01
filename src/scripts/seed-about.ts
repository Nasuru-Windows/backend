import { sql } from '../lib/db';

/**
 * Seeds the About page content (windows, doors and glass). Safe to re-run: upserts row 1.
 * Keep in step with the getAbout() fallback in users/src/lib/api.ts.
 */
async function main() {
  console.log('Seeding About content into Neon Database...');

  const headline = 'About {business_name}';
  const subheading = 'Aluminium windows, doors and glass, supplied and installed across Nigeria';

  const bodyHtml = `<p><strong>{business_name}</strong> designs, fabricates and installs aluminium windows, doors and glass systems for homes, offices, shops, churches, schools, hotels and new developments across Lagos and Nigeria. From one replacement window to a full building facade, we measure accurately, build to your opening and fit it to last.</p><h3>What We Make and Install</h3><ul><li><strong>Aluminium casement windows:</strong> hinged windows that seal tightly against dust and rain, with optional built-in burglary proof and mosquito nets.</li><li><strong>Aluminium sliding windows:</strong> space-saving 2-track and 3-track windows with net tracks for kitchens, corridors and shops.</li><li><strong>Projected (awning) and fixed windows:</strong> for bathrooms, stairwells, tall walls and combination windows.</li><li><strong>Aluminium and glass doors:</strong> swing doors, sliding doors, frameless glass doors and automatic sensor doors.</li><li><strong>Curtain wall and glass facades:</strong> curtain wall glazing, spider glass and shop fronts for offices, plazas and churches.</li><li><strong>Office glass partitions:</strong> framed and frameless partitions that keep workspaces bright.</li><li><strong>Glass options:</strong> clear, tinted, reflective, frosted, tempered, laminated and double-glazed.</li></ul><h3>Why Choose {business_name}?</h3><ul><li><strong>Built for the Nigerian climate:</strong> frames, gaskets and glass that stand up to heat, harmattan dust and heavy rain.</li><li><strong>Accurate site measurement:</strong> we measure every opening before fabrication, so windows fit the first time.</li><li><strong>Fair, transparent pricing:</strong> itemised quotes with trade rates for contractors, developers and bulk orders.</li><li><strong>Professional installation:</strong> level fixing, sealed joints and a clean site when we leave.</li></ul><h3>Who We Work For</h3><p>Homeowners, landlords, architects, contractors, estate developers, churches, schools, banks, hotels and shop owners. Send us your window and door sizes, or book a site visit, for a free, no-obligation quote.</p>`;

  const stats = [
    { label: 'Window & door systems', value: '15+' },
    { label: 'Site measurement', value: 'Free' },
    { label: 'Supply & installation', value: 'Nationwide' },
    { label: 'Quotes', value: 'Free' },
  ];

  const rows = await sql`
    INSERT INTO public.about_content (id, headline, subheading, body_html, stats, updated_at)
    VALUES (1, ${headline}, ${subheading}, ${bodyHtml}, ${JSON.stringify(stats)}::jsonb, NOW())
    ON CONFLICT (id) DO UPDATE SET
      headline = EXCLUDED.headline,
      subheading = EXCLUDED.subheading,
      body_html = EXCLUDED.body_html,
      stats = EXCLUDED.stats,
      updated_at = NOW()
    RETURNING id, headline, subheading, updated_at;
  `;

  console.log('✅ About content seeded into database successfully:', rows[0]);
}

main().catch((err) => {
  console.error('❌ Failed to seed About content:', err);
  process.exit(1);
});
