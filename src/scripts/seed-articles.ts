import { sql } from '../lib/db';
import { slugify, estimateReadingMinutes } from '../lib/slug';

/**
 * Seeds window, door and glass guides (original copy) and their categories. Safe to re-run:
 * upserts by slug. Articles are published; edit or unpublish them anytime from the admin.
 *
 * These guides cover keywords the existing price guides do not: curtain wall, spider glass,
 * aluminium and frameless glass doors, projected windows, shop fronts, office partitions,
 * burglary-proof casement windows, reflective glass and windows for churches and halls.
 * In-text links point at the existing guides on the live site.
 */

type Seed = {
  title: string;
  excerpt: string;
  metaTitle: string;
  metaDescription: string;
  keywords: string[];
  categories: string[];
  daysAgo: number;
  featured?: boolean;
  html: string;
};

const CATEGORIES: Record<string, string> = {
  'Window Guides': 'How to choose casement, sliding, projected and fixed aluminium windows.',
  'Doors & Glass': 'Aluminium doors, frameless glass doors and glass options for homes and businesses.',
  'Commercial Glazing': 'Curtain wall, spider glass, shop fronts and office partitions for commercial buildings.',
  Security: 'Burglary proof, security mesh and safety glass for Nigerian homes and businesses.',
};

const ARTICLES: Seed[] = [
  {
    title: 'Curtain Wall Glazing in Nigeria: Types, Costs and Uses',
    excerpt:
      'What a curtain wall is, how stick and unitised systems differ, where spider glass fits in, and what drives the cost of a glass facade in Nigeria.',
    metaTitle: 'Curtain Wall Glazing in Nigeria: Types, Costs & Uses',
    metaDescription:
      'A plain guide to curtain wall and glass facades in Nigeria: stick vs unitised systems, spider glass, glass choices and what affects the cost per square metre.',
    keywords: ['curtain wall Nigeria', 'curtain wall glazing', 'glass facade', 'structural glazing', 'spider glass', 'curtain wall cost per square metre'],
    categories: ['Commercial Glazing'],
    daysAgo: 0,
    html: `<p>Drive through Victoria Island, Ikeja or Lekki and you will see offices, banks, plazas and churches wrapped in glass. That glass skin is a <strong>curtain wall</strong>: a lightweight aluminium frame, filled with glass, that hangs on the outside of the building structure instead of carrying the building's weight. This guide explains the main types, the glass choices and what decides the price.</p>
<h2>What is a curtain wall?</h2>
<p>A curtain wall is a non-structural facade. The concrete or steel frame holds the building up, while the aluminium curtain wall is fixed to the slab edges and keeps out rain, wind and dust. Because it carries only its own weight and wind load, it can run across several floors as one continuous sheet of glass, which is why it is popular for offices, hotels, hospitals, shopping plazas, stairwell towers and church frontages.</p>
<h2>Main types of curtain wall</h2>
<ul>
<li><strong>Stick system:</strong> vertical mullions and horizontal transoms are fixed on site piece by piece, then glazed. It is the most common system in Nigeria because it is flexible and suits buildings of two to ten floors.</li>
<li><strong>Unitised system:</strong> complete glazed panels are assembled in the workshop and lifted into place. It is faster on site and suits tall towers and repeated floor plans.</li>
<li><strong>Structural glazing:</strong> the glass is bonded to the frame with structural silicone so no aluminium caps show outside, giving a smooth, all-glass look.</li>
<li><strong>Spider glass (point-fixed glazing):</strong> thick tempered glass held at the corners by stainless steel spider fittings, with no frame at all. It is used for entrance canopies, lobbies, shop fronts and feature walls.</li>
</ul>
<h2>Choosing the glass</h2>
<p>Glass decides how the building looks, how hot it gets inside and how safe it is. Reflective and tinted glass are the usual choice in Nigeria because they cut glare and solar heat and give daytime privacy. Tempered glass is used where people can touch or impact the glass, and laminated glass holds together if it breaks, which matters above walkways. Double-glazed units reduce heat and noise further for air-conditioned offices. See our guide to <a href="/articles/window-glass-types-and-prices-in-nigeria">window glass types and prices</a> for more detail.</p>
<h2>What affects the cost of a curtain wall</h2>
<ul>
<li><strong>Area and height:</strong> curtain walls are priced per square metre, and higher floors need more scaffolding or access equipment.</li>
<li><strong>System type:</strong> structural glazing and spider glass cost more than a standard stick system with pressure caps.</li>
<li><strong>Glass specification:</strong> reflective, tempered, laminated and double-glazed glass each raise the price per square metre.</li>
<li><strong>Aluminium profile:</strong> deeper, heavier mullions are needed for wider spans and stronger wind loads.</li>
<li><strong>Openers:</strong> projected vents and doors built into the facade add hardware and labour.</li>
</ul>
<p>Because every facade is different, a reliable price comes from drawings or a site visit. Send us the elevation drawings or the width and height of each glazed area and we will quote per square metre with the glass and system clearly stated.</p>
<h2>Maintenance</h2>
<p>A well-built curtain wall needs little care: wash the glass regularly to remove harmattan dust, keep drainage holes clear and have the silicone joints inspected every few years. Cracked glass should be replaced quickly to protect the seals around it.</p>
<p>Planning a glass facade? Contact us with your drawings for a curtain wall quote.</p>`,
  },
  {
    title: 'Aluminium Doors in Nigeria: Swing, Sliding and Frameless Glass',
    excerpt:
      'Compare aluminium swing doors, sliding patio doors, frameless glass doors and automatic sensor doors, with tips on glass, locks and where each one works best.',
    metaTitle: 'Aluminium & Glass Doors in Nigeria: Types Compared',
    metaDescription:
      'Aluminium swing doors, sliding doors, frameless glass doors and automatic doors compared for Nigerian homes, offices and shops, with glass and lock advice.',
    keywords: ['aluminium door', 'aluminium glass door', 'aluminium sliding door', 'frameless glass door', 'automatic sliding door Nigeria', 'glass door price in Lagos'],
    categories: ['Doors & Glass'],
    daysAgo: 1,
    html: `<p>Aluminium doors are everywhere in modern Nigerian buildings: office entrances, shop fronts, balconies, kitchens leading to the yard and the sliding doors that open a living room onto a terrace. They do not rust, warp or attract termites, and they can hold large panels of glass. Here is how the main types compare.</p>
<h2>Aluminium swing (hinged) doors</h2>
<p>The everyday aluminium glass door. A single or double leaf hinges from the frame, with glass in the upper part or the full height. Swing doors suit offices, shops, clinics, balconies and internal partitions. Ask for a good lock, strong hinges and a door closer on busy entrances so the door does not slam.</p>
<h2>Aluminium sliding doors</h2>
<p>Sliding doors run on a track, so they never take up floor space when open. They are ideal for balconies, patios and living rooms, and a three-track frame lets you add a sliding mosquito net. Choose quality rollers and a heavy bottom track: cheap rollers are the main reason sliding doors become hard to move. The same advice applies to <a href="/articles/sliding-window-prices-in-nigeria-2026">sliding windows</a>.</p>
<h2>Frameless glass doors</h2>
<p>A frameless glass door is a single panel of thick tempered glass, usually 10mm or 12mm, held by stainless steel patch fittings and turning on a floor spring. With no visible frame, it looks clean and premium, which is why banks, showrooms, hotels, offices and boutiques use it. Only tempered glass should be used, because it is much stronger than ordinary glass and breaks into blunt pieces.</p>
<h2>Automatic sensor doors</h2>
<p>Automatic sliding doors open when a sensor detects someone approaching. They suit supermarkets, hospitals, banks and hotels with heavy foot traffic. Plan for backup power, because an automatic door must still open and lock safely during a power cut.</p>
<h2>Choosing glass and finish</h2>
<ul>
<li><strong>Clear glass</strong> for shop fronts and entrances where you want people to see in.</li>
<li><strong>Frosted glass</strong> for bathrooms, offices and private rooms.</li>
<li><strong>Tinted or reflective glass</strong> to reduce heat and glare on sun-facing doors.</li>
<li><strong>Frame colours:</strong> white, grey, black, bronze and wood-grain powder coatings.</li>
</ul>
<h2>Security tips</h2>
<p>For external doors, use laminated or tempered glass, a multi-point lock and, where needed, a separate security door or shutter. Our guide to <a href="/articles/security-and-burglary-proof-window-prices-in-nigeria">burglary-proof windows</a> covers the same options for windows.</p>
<p>Need a new door? Send us the width and height of the opening for a free quote.</p>`,
  },
  {
    title: 'Projected Windows: What They Are and Where to Use Them',
    excerpt:
      'Projected (awning) windows open outward from the bottom, so they let air in even when it rains. Learn where they work best, typical prices and how to combine them.',
    metaTitle: 'Projected Windows in Nigeria: Uses, Pros & Prices',
    metaDescription:
      'Projected (awning) windows explained: how they open, where to use them in Nigerian buildings, pros and cons, typical 2026 prices and combination designs.',
    keywords: ['projected window', 'projected window price in Nigeria', 'awning window', 'top hung window', 'aluminium projected window'],
    categories: ['Window Guides'],
    daysAgo: 2,
    html: `<p>A <strong>projected window</strong>, also called an awning or top-hung window, is hinged at the top and pushes outward from the bottom. Because the open sash forms a small roof over the gap, you can leave it open for ventilation during light rain. It is one of the most useful window types for Nigerian buildings and is often built into larger glass walls.</p>
<h2>Where projected windows work best</h2>
<ul>
<li><strong>Bathrooms and toilets:</strong> high-level projected windows with frosted glass give privacy and constant airflow.</li>
<li><strong>Stairwells and landings:</strong> they open above head height where a casement would get in the way.</li>
<li><strong>Kitchens:</strong> steam escapes even when it is raining outside.</li>
<li><strong>Curtain walls and glass facades:</strong> projected vents are the usual opening panel in a <a href="/articles/curtain-wall-glazing-in-nigeria-types-costs-and-uses">curtain wall</a>.</li>
<li><strong>Combination windows:</strong> a fixed picture window below with a projected window above gives a big view and fresh air.</li>
</ul>
<h2>Pros and cons</h2>
<ul>
<li><strong>Pros:</strong> ventilation in the rain, good seal when closed, safe at height, works well with reflective and tinted glass.</li>
<li><strong>Cons:</strong> the opening is smaller than a casement, the sash sticks out over walkways, and it is not a fire escape route.</li>
</ul>
<h2>How much does a projected window cost?</h2>
<p>As a 2026 guide, an aluminium projected window costs about ₦65,000 to ₦130,000 depending on size, aluminium profile and glass. Friction stays, handles and locks also affect the price. Compare this with the costs in our <a href="/articles/aluminium-window-prices-in-nigeria-2026">aluminium window price guide</a> and the <a href="/articles/types-of-windows-in-nigeria-a-complete-guide">guide to window types</a>.</p>
<h2>Tips before you order</h2>
<ul>
<li>Use stainless steel friction stays, which hold the sash at any angle and resist rust.</li>
<li>Choose frosted glass for bathrooms and reflective or tinted glass on sunny elevations.</li>
<li>Add a fixed or roll-up mosquito net on the inside, since the sash opens outward.</li>
<li>Keep the open sash clear of walkways and gates.</li>
</ul>
<p>Want projected windows in your building? Send us your sizes for a free quote.</p>`,
  },
  {
    title: 'Shop Front Glass and Aluminium: A Guide for Nigerian Businesses',
    excerpt:
      'How to plan an aluminium and glass shop front that shows off your goods, stays secure and suits the Nigerian climate, from glass choice to doors and shutters.',
    metaTitle: 'Shop Front Glass & Aluminium in Nigeria: Full Guide',
    metaDescription:
      'Plan an aluminium and glass shop front for your store in Nigeria: display glass, frameless or aluminium doors, security shutters, signage space and costs.',
    keywords: ['shop front', 'shop front glass', 'aluminium shop front', 'storefront glass Nigeria', 'glass shop design Lagos'],
    categories: ['Commercial Glazing', 'Doors & Glass'],
    daysAgo: 3,
    html: `<p>Your shop front is the first thing a customer sees. A clear, well-lit glass front shows your goods from the road and makes the shop feel open and trustworthy. Pharmacies, supermarkets, boutiques, phone shops, restaurants, banks and car showrooms across Nigeria all rely on aluminium and glass shop fronts. Here is how to plan one.</p>
<h2>Parts of a shop front</h2>
<ul>
<li><strong>Display glass:</strong> large fixed panels, usually clear tempered or laminated glass, so customers can see in.</li>
<li><strong>Entrance door:</strong> an aluminium glass door, a <a href="/articles/aluminium-doors-in-nigeria-swing-sliding-and-frameless-glass">frameless glass door</a> or an automatic sliding door.</li>
<li><strong>Fanlight and signage band:</strong> glass or aluminium composite panel above the door for your sign.</li>
<li><strong>Security:</strong> a roller shutter, collapsible gate or laminated glass for night-time protection.</li>
</ul>
<h2>Choosing the glass</h2>
<p>Clear glass sells best because people can see your products. On sun-facing fronts, a light tint or solar film reduces heat and stops goods fading. For safety, use tempered glass in doors and low panels and laminated glass where security matters. Our guide to <a href="/articles/window-glass-types-and-prices-in-nigeria">glass types and prices</a> explains each option.</p>
<h2>Framed or frameless?</h2>
<p>An aluminium-framed shop front is cost-effective, strong and easy to repair. A frameless or <a href="/articles/curtain-wall-glazing-in-nigeria-types-costs-and-uses">spider glass</a> front looks more premium and suits banks, showrooms and fashion stores. Many shops combine a framed display with a frameless door.</p>
<h2>What affects the cost</h2>
<ul>
<li>Total glass area and the thickness of the glass.</li>
<li>Type of entrance door and its hardware.</li>
<li>Frame colour and profile size.</li>
<li>Security shutters and signage panels.</li>
<li>Access at the site, such as a busy roadside or upper-floor shop.</li>
</ul>
<h2>Tips for Nigerian shops</h2>
<ul>
<li>Leave space for a roller shutter box above the glass if you plan to add one later.</li>
<li>Use a door closer and a strong lock on the entrance.</li>
<li>Seal the base well so rainwater and dust stay outside.</li>
<li>Clean the glass often during harmattan so your display always looks sharp.</li>
</ul>
<p>Opening or upgrading a shop? Send us the width and height of your frontage for a shop front quote.</p>`,
  },
  {
    title: 'Office Glass Partitions in Nigeria: Framed vs Frameless',
    excerpt:
      'Glass partitions turn open-plan offices into meeting rooms and cabins without losing light. Compare framed aluminium and frameless glass partitions and what they cost.',
    metaTitle: 'Office Glass Partitions in Nigeria: Framed vs Frameless',
    metaDescription:
      'Compare aluminium framed and frameless office glass partitions in Nigeria: looks, privacy, sound, glass thickness, doors and what affects the cost per m².',
    keywords: ['office partition', 'office glass partition Nigeria', 'aluminium partition', 'frameless glass partition', 'glass partition price Lagos'],
    categories: ['Commercial Glazing'],
    daysAgo: 4,
    html: `<p>Glass partitions divide an office into meeting rooms, manager's cabins and reception areas while keeping daylight flowing through the whole floor. They are faster and cleaner to install than block walls, and they can be moved if your office layout changes. There are two main styles.</p>
<h2>Aluminium framed partitions</h2>
<p>Glass panels sit in a slim aluminium frame, often with a solid lower panel. Framed partitions are cost-effective, sturdy and easy to fit with standard aluminium doors and blinds. They suit banks, schools, hospitals and busy offices where durability matters more than a minimal look.</p>
<h2>Frameless glass partitions</h2>
<p>Frameless partitions use thick tempered glass, usually 10mm or 12mm, fixed into slim floor and ceiling channels with clear joints between panels. The result is a clean, modern look that makes small offices feel larger. Pair them with a <a href="/articles/aluminium-doors-in-nigeria-swing-sliding-and-frameless-glass">frameless glass door</a> on a floor spring.</p>
<h2>Privacy and sound</h2>
<ul>
<li><strong>Frosted film or frosted glass</strong> bands give privacy at eye level while letting light through.</li>
<li><strong>Laminated or double glazing</strong> reduces sound between rooms, useful for boardrooms and HR offices. See our guide to <a href="/articles/soundproof-windows-in-nigeria">soundproof windows</a>.</li>
<li><strong>Blinds</strong> between or behind the glass can be closed for meetings.</li>
</ul>
<h2>What affects the price</h2>
<ul>
<li>Partition area in square metres and the ceiling height.</li>
<li>Framed or frameless system, and glass thickness.</li>
<li>Number and type of doors.</li>
<li>Frosting, branding film and blinds.</li>
</ul>
<p>Partitions are priced per square metre plus doors, so the best way to budget is to share your floor plan. Always insist on tempered glass: it is a safety requirement for glass at body height.</p>
<p>Fitting out an office? Send us your floor plan for a glass partition quote.</p>`,
  },
  {
    title: 'Casement Windows with Burglary Proof: Built-In vs Separate',
    excerpt:
      'Should your burglary proof be built into the aluminium casement window or fixed as a separate protector? Compare strength, looks, cost and safety.',
    metaTitle: 'Casement Window with Burglary Proof: Built-in vs Separate',
    metaDescription:
      'Built-in burglary bars vs separate iron protectors for aluminium casement windows in Nigeria: strength, looks, fire safety and typical 2026 added costs.',
    keywords: ['casement window with burglary proof', 'burglary proof windows Nigeria', 'casement window with net and burglary', 'aluminium window burglary proof design', 'window protector Nigeria'],
    categories: ['Security', 'Window Guides'],
    daysAgo: 5,
    html: `<p>In Nigeria, most homeowners want every ground-floor window protected. With aluminium <a href="/articles/casement-window-prices-in-nigeria-2026">casement windows</a> there are two main ways to do it: burglary bars built into the window frame, or a separate steel protector fixed into the wall. Here is how they compare.</p>
<h2>Built-in burglary proof</h2>
<p>Aluminium or steel bars are fixed inside the casement frame during fabrication, so the window and its protection come as one unit. This is what most people mean by a <strong>casement window with burglary proof</strong>.</p>
<ul>
<li><strong>Pros:</strong> neat, modern look; no extra work on the wall; the bars match the frame colour.</li>
<li><strong>Cons:</strong> the protection is only as strong as the frame and its fixing into the wall, so the quality of the profile and the fixing matters.</li>
</ul>
<h2>Separate steel protector</h2>
<p>A wrought-iron or mild-steel protector is anchored into the blockwork outside or inside the window.</p>
<ul>
<li><strong>Pros:</strong> very strong when properly anchored; can be added to existing windows.</li>
<li><strong>Cons:</strong> heavier look; needs painting to stop rust; can make window cleaning harder.</li>
</ul>
<h2>Adding a mosquito net</h2>
<p>A popular combination is a <strong>casement window with net and burglary proof</strong>: the net sits on the inside so you can open the window for breeze at night while the bars keep intruders out. Read more in our guide to <a href="/articles/mosquito-nets-for-windows-in-nigeria">mosquito nets for windows</a>. Stainless steel security mesh does both jobs in one screen.</p>
<h2>How much does burglary proof add?</h2>
<p>As a 2026 guide, built-in aluminium burglary bars add about ₦20,000 to ₦45,000 per window over a plain casement window, and a separate steel protector costs about ₦25,000 to ₦70,000 depending on size and design. See <a href="/articles/security-and-burglary-proof-window-prices-in-nigeria">security and burglary-proof window prices</a> for the full breakdown.</p>
<h2>Do not forget fire safety</h2>
<p>Every bedroom should have a way out in an emergency. Consider at least one window or door with a lockable, openable protector, and keep the key somewhere everyone in the house knows.</p>
<p>Want secure casement windows? Send us your window sizes for a free quote.</p>`,
  },
  {
    title: 'Reflective Glass Windows: Pros, Cons and Colours',
    excerpt:
      'Reflective glass gives buildings that mirror look and keeps rooms cooler. Learn how it works, the popular colours in Nigeria, and when tinted or clear glass is better.',
    metaTitle: 'Reflective Glass Windows in Nigeria: Pros, Cons & Colours',
    metaDescription:
      'How reflective glass works, popular colours in Nigeria (blue, silver, bronze, green), pros and cons for homes and offices, and how it compares to tinted glass.',
    keywords: ['reflective glass', 'reflective glass windows Nigeria', 'blue reflective glass', 'tinted glass vs reflective glass', 'mirror glass windows'],
    categories: ['Doors & Glass', 'Window Guides'],
    daysAgo: 6,
    html: `<p>Reflective glass has a thin metallic coating that bounces back part of the sunlight. From outside it looks like a mirror; from inside you can still see out. It is one of the most popular window glass choices in Nigeria for offices, churches, plazas and modern homes, because it cuts heat and glare and gives daytime privacy.</p>
<h2>How reflective glass works</h2>
<p>The coating reflects a share of the sun's heat and light before it enters the room. During the day the outside is brighter than the inside, so people outside see a reflection while you see out clearly. At night, with lights on indoors, the effect reverses and people can see in, so you still need blinds or curtains for night-time privacy.</p>
<h2>Popular colours</h2>
<ul>
<li><strong>Blue reflective:</strong> the classic look for offices, banks and churches.</li>
<li><strong>Silver or grey reflective:</strong> a neutral, modern mirror finish.</li>
<li><strong>Bronze or brown:</strong> warm tones that suit homes and earthy facades.</li>
<li><strong>Green reflective:</strong> common on commercial buildings and curtain walls.</li>
</ul>
<h2>Pros</h2>
<ul>
<li>Reduces solar heat, so rooms stay cooler and air conditioners work less.</li>
<li>Cuts glare on screens and desks.</li>
<li>Gives daytime privacy without blinds.</li>
<li>Creates a sleek, uniform look on <a href="/articles/curtain-wall-glazing-in-nigeria-types-costs-and-uses">curtain walls</a> and facades.</li>
</ul>
<h2>Cons</h2>
<ul>
<li>Lets in less daylight than clear glass, so rooms can feel darker.</li>
<li>No privacy at night with the lights on.</li>
<li>Strong reflections can dazzle neighbours or drivers in some positions.</li>
</ul>
<h2>Reflective, tinted or clear?</h2>
<p>Tinted glass is coloured through the body and reduces heat with less mirror effect. Clear glass gives the most light and suits shaded windows. Frosted glass is best for bathrooms. Our guides to <a href="/articles/tinted-frosted-or-clear-glass-which-window-glass-to-choose">tinted, frosted or clear glass</a> and <a href="/articles/window-glass-types-and-prices-in-nigeria">window glass prices</a> compare all the options.</p>
<p>Not sure which glass suits your building? Ask us for samples and a free quote.</p>`,
  },
  {
    title: 'Windows for Churches, Mosques and Event Halls',
    excerpt:
      'Large worship centres and halls need windows that bring in light and air without glare or heat. A guide to tall aluminium windows, glass and ventilation for big spaces.',
    metaTitle: 'Windows for Churches & Event Halls in Nigeria: Guide',
    metaDescription:
      'Choose windows for churches, mosques, schools and event halls in Nigeria: tall aluminium windows, projected vents, reflective glass, security and maintenance.',
    keywords: ['church windows Nigeria', 'aluminium windows for church', 'event hall windows', 'tall aluminium windows', 'school windows Nigeria'],
    categories: ['Window Guides', 'Commercial Glazing'],
    daysAgo: 7,
    html: `<p>Churches, mosques, event halls and school assembly halls have very tall walls and hold hundreds of people at a time. The windows have to bring in daylight, move a lot of air, keep out rain and stay secure when the building is empty. Here is how to plan them.</p>
<h2>Go tall and combine window types</h2>
<p>The best designs for big halls combine fixed glass with opening sections. A typical tall aluminium window has a fixed picture panel or arched head at the top, <a href="/articles/projected-windows-what-they-are-and-where-to-use-them">projected windows</a> in the middle that open even in the rain, and <a href="/articles/casement-window-prices-in-nigeria-2026">casement windows</a> or sliding windows at the bottom for cross ventilation.</p>
<h2>Light without glare or heat</h2>
<ul>
<li><strong>Reflective or tinted glass</strong> on sun-facing walls keeps the hall cooler and cuts glare. See our guide to <a href="/articles/reflective-glass-windows-pros-cons-and-colours">reflective glass</a>.</li>
<li><strong>Clear glass</strong> on shaded walls brings in the most daylight.</li>
<li><strong>Frosted or decorative glass</strong> behind the altar or stage reduces distraction.</li>
</ul>
<h2>Ventilation for large crowds</h2>
<p>A full hall gets hot quickly, especially during power cuts. Plan opening windows on opposite walls so air can flow across the hall, and put projected vents high up where hot air collects. Add mosquito nets to the lower windows for evening services.</p>
<h2>Security</h2>
<p>Halls are often empty for days. Use burglary proof on ground-floor windows and laminated glass where windows are easy to reach. Our guide to <a href="/articles/casement-windows-with-burglary-proof-built-in-vs-separate">casement windows with burglary proof</a> explains the options.</p>
<h2>Maintenance</h2>
<p>Tall windows need safe access for cleaning. Ask for opening sections that can be reached from inside, stainless steel hinges and stays, and drainage in the frames. A yearly check of seals, handles and locks keeps everything working smoothly. See <a href="/articles/how-to-clean-and-maintain-aluminium-windows">how to clean and maintain aluminium windows</a>.</p>
<p>Building or renovating a worship centre or hall? Send us your drawings for a window quote.</p>`,
  },
];

/** Internal links: strong SEO signal and keeps readers moving through the site. */
function relatedSection(self: Seed): string {
  const mine = new Set(self.categories);
  const picks = ARTICLES.filter((o) => o !== self)
    .map((o) => ({ o, score: o.categories.filter((c) => mine.has(c)).length }))
    .sort((a, b) => b.score - a.score || a.o.daysAgo - b.o.daysAgo)
    .slice(0, 3)
    .map(({ o }) => `<li><a href="/articles/${slugify(o.title)}">${o.title}</a></li>`)
    .join('');
  return `<h2>Related guides</h2><ul>${picks}</ul><p>Ready for a price? <a href="/about">Contact Nasuru Windows Technologies</a> for a free quote, try our <a href="/estimator">window cost estimator</a>, or <a href="/articles">browse all our guides</a>.</p>`;
}

function checkSeo(a: Seed) {
  const warn: string[] = [];
  if (a.metaTitle.length > 60) warn.push(`metaTitle ${a.metaTitle.length}>60`);
  if (a.metaDescription.length < 110 || a.metaDescription.length > 160) warn.push(`metaDescription ${a.metaDescription.length}`);
  if (/[\u2014\u2013]|&mdash;|&ndash;/.test(a.html + a.title + a.excerpt + a.metaTitle + a.metaDescription)) warn.push('contains dash character');
  if (warn.length) console.warn(`  ! ${a.title}: ${warn.join(', ')}`);
}

async function main() {
  console.log('Seeding categories and articles...');

  const catIds: Record<string, string> = {};
  for (const [name, description] of Object.entries(CATEGORIES)) {
    const slug = slugify(name);
    const rows = await sql`
      INSERT INTO public.categories (name, slug, description)
      VALUES (${name}, ${slug}, ${description})
      ON CONFLICT (slug) DO UPDATE SET name = EXCLUDED.name, description = EXCLUDED.description
      RETURNING id`;
    catIds[name] = rows[0].id as string;
  }

  for (const a of ARTICLES) {
    const slug = slugify(a.title);
    checkSeo(a);
    // Replace the plain closing call-to-action with related links and a linked call-to-action.
    const html = a.html.slice(0, a.html.lastIndexOf('<p>')) + relatedSection(a);
    const keywords = [...new Set([...a.keywords, 'Nigeria', 'Lagos'])];
    const publishedAt = new Date(Date.now() - a.daysAgo * 86_400_000).toISOString();
    const rows = await sql`
      INSERT INTO public.articles
        (slug, title, excerpt, content_html, meta_title, meta_description, keywords,
         status, featured, author, reading_minutes, published_at)
      VALUES
        (${slug}, ${a.title}, ${a.excerpt}, ${html}, ${a.metaTitle}, ${a.metaDescription},
         ${keywords}, 'published', ${a.featured ?? false}, 'Nasuru Windows Technologies',
         ${estimateReadingMinutes(html)}, ${publishedAt})
      ON CONFLICT (slug) DO UPDATE SET
        title = EXCLUDED.title, excerpt = EXCLUDED.excerpt, content_html = EXCLUDED.content_html,
        meta_title = EXCLUDED.meta_title, meta_description = EXCLUDED.meta_description,
        keywords = EXCLUDED.keywords, reading_minutes = EXCLUDED.reading_minutes,
        featured = EXCLUDED.featured
      RETURNING id`;
    const articleId = rows[0].id as string;
    await sql`DELETE FROM public.article_categories WHERE article_id = ${articleId}`;
    for (const c of a.categories) {
      await sql`
        INSERT INTO public.article_categories (article_id, category_id)
        VALUES (${articleId}, ${catIds[c]}) ON CONFLICT DO NOTHING`;
    }
    console.log(`  ✓ ${slug}`);
  }

  console.log('✅ Done.');
}

main().catch((err) => {
  console.error('❌ Failed to seed articles:', err);
  process.exit(1);
});
