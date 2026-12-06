/**
 * ============================================================================
 *  CENTRALISED MEDIA REGISTRY
 * ============================================================================
 *  Every photograph on the site is referenced by key from this file.
 *
 *  The current images are licensed Unsplash photographs used as ILLUSTRATIVE
 *  references only. They are not Yahweh Kitchens & Interiors projects.
 *
 *  To swap in studio photography:
 *    1. Put the file in /public/projects/ (e.g. /public/projects/kitchen-01.jpg)
 *    2. Change `src` to that path: src: '/projects/kitchen-01.jpg'
 *    3. Update `alt` to describe the actual photograph.
 *  Non-Unsplash sources are served as-is (no responsive srcset is generated).
 * ============================================================================
 */

export interface MediaAsset {
  src: string;
  alt: string;
}

const unsplash = (id: string) => `https://images.unsplash.com/photo-${id}`;

export const mediaAssets = {
  /* --- Global / Home ---------------------------------------------------- */
  heroLiving: {
    src: unsplash('1600607687939-ce8a6c25118c'),
    alt: 'Open-plan living space with a full-height timber feature wall, neutral sofa and kitchen beyond',
  },
  introCourtyardDining: {
    src: unsplash('1604578762246-41134e37f9cc'),
    alt: 'Teak dining table beneath a layered pendant, opening onto a planted courtyard and lap pool',
  },

  /* --- Services ---------------------------------------------------------- */
  serviceModularKitchen: {
    src: unsplash('1609347744403-2306e8a9ae27'),
    alt: 'Warm ivory modular kitchen with a veined waterfall island, cane counter chairs and open oak shelving',
  },
  serviceCompleteHome: {
    src: unsplash('1593696140826-c58b021acf8b'),
    alt: 'Open-plan apartment interior with living and dining zones in a calm neutral palette',
  },
  serviceLivingRoom: {
    src: unsplash('1600566753104-685f4f24cb4d'),
    alt: 'Living room with a bespoke timber-panelled media wall and integrated linear fireplace',
  },
  serviceBedroom: {
    src: unsplash('1609766857041-ed402ea8069a'),
    alt: 'Light-filled bedroom with layered linen bedding, wall mirror and timber bedside table',
  },
  serviceWardrobe: {
    src: unsplash('1595428774223-ef52624120d2'),
    alt: 'Floor-to-ceiling light oak storage unit with open shelving and closed compartments',
  },
  serviceCommercial: {
    src: unsplash('1497366412874-3415097a27e7'),
    alt: 'Workplace corridor with black-framed glass partitions and polished concrete floor',
  },

  /* --- Concept 01 · Warm Walnut & Quartz Parallel Kitchen --------------- */
  c01Cover: {
    src: unsplash('1617228069096-4638a7ffc906'),
    alt: 'Parallel kitchen in warm neutral tones opening onto a garden window',
  },
  c01Detail: {
    src: unsplash('1556912167-f556f1f39fdf'),
    alt: 'Kitchen with timber-clad island, globe pendants and glass-fronted wall cabinets',
  },
  c01Shelf: {
    src: unsplash('1556909190-eccf4a8bf97a'),
    alt: 'Floating timber shelves against white tiled wall with ceramic cookware',
  },

  /* --- Concept 02 · Matte Slate & Brass Island Culinary Space ----------- */
  c02Cover: {
    src: unsplash('1622372738946-62e02505feb3'),
    alt: 'Dark kitchen with timber-lined niche, glass display cabinet and brass-framed stools',
  },
  c02Island: {
    src: unsplash('1588854337236-6889d631faa8'),
    alt: 'Charcoal kitchen cabinetry with a white veined stone island and track lighting',
  },
  c02Brass: {
    src: unsplash('1565538810643-b5bdb714032a'),
    alt: 'Brushed brass tap over a stone counter with taupe shaker cabinetry',
  },

  /* --- Concept 03 · Travertine & Teak Residence Living Pavilion -------- */
  c03Cover: {
    src: unsplash('1600585152915-d208bec867a1'),
    alt: 'Living pavilion with textured stone wall, timber panelling and garden-facing glazing',
  },
  c03Lounge: {
    src: unsplash('1600210492493-0946911123ea'),
    alt: 'Lounge under a timber-lined sloping ceiling with leather seating and full-height windows',
  },
  c03Dining: {
    src: unsplash('1604014237800-1c9102c219da'),
    alt: 'Open living and dining space with timber wall cladding and stone-tiled accent',
  },

  /* --- Concept 04 · Minimalist Double-Height Lounge -------------------- */
  c04Cover: {
    src: unsplash('1613545325278-f24b0cae1224'),
    alt: 'Double-height lounge with a full-height stone-clad fireplace wall, mezzanine balcony and soft daylight',
  },
  c04Evening: {
    src: unsplash('1564078516393-cf04bd966897'),
    alt: 'Double-height living room at dusk with warm lamp light and tall windows',
  },
  c04Daylight: {
    src: unsplash('1560448204-e02f11c3d0e2'),
    alt: 'Bright living room with wraparound windows, soft seating and pale flooring',
  },

  /* --- Concept 05 · Fluted Oak & Linen Master Suite -------------------- */
  c05Cover: {
    src: unsplash('1617325247661-675ab4b64ae2'),
    alt: 'Low solid-timber platform bed dressed in layered linen against a textured plaster wall, with a brass pendant',
  },
  c05Bed: {
    src: unsplash('1616594039964-ae9021a400a0'),
    alt: 'Bedroom with a channel-tufted upholstered bed, dark accent wall and sculptural lighting',
  },
  c05Console: {
    src: unsplash('1616627781431-23b776aad6b2'),
    alt: 'Low light-oak console unit against a soft terracotta-plaster wall',
  },

  /* --- Concept 06 · Quiet Monochrome Guest Sanctuary ------------------- */
  c06Cover: {
    src: unsplash('1617104678098-de229db51175'),
    alt: 'Guest bedroom in charcoal and ivory with layered bedding and garden view',
  },
  c06Texture: {
    src: unsplash('1616627561839-074385245ff6'),
    alt: 'Bedroom with concrete-finish wall, timber bed frame and rust linen throw',
  },
  c06Window: {
    src: unsplash('1600573472591-ee6b68d14c68'),
    alt: 'Minimal bedroom corner with sliding glass doors and a single pendant lamp',
  },

  /* --- Concept 07 · Contemporary 3BHK Urban Residence ------------------ */
  c07Cover: {
    src: unsplash('1600607687920-4e2a09cf159d'),
    alt: 'Residence interior with dining table, open staircase and glazed partitions',
  },
  c07Kitchen: {
    src: unsplash('1600566752229-250ed79470f8'),
    alt: 'White kitchen with marble-look backsplash, integrated appliances and island seating',
  },
  c07Wardrobe: {
    src: unsplash('1558997519-83ea9252edf8'),
    alt: 'Flush timber wardrobe doors with slim vertical handles',
  },

  /* --- Concept 08 · Warm Minimalist Villa Interior --------------------- */
  c08Cover: {
    src: unsplash('1600566753151-384129cf4e3e'),
    alt: 'Villa living room opening through large sliders to a courtyard pool',
  },
  c08Stair: {
    src: unsplash('1600573472550-8090b5e0745e'),
    alt: 'Floating timber staircase beside glass balustrade and pool-facing windows',
  },
  c08Bath: {
    src: unsplash('1600607688066-890987f18a86'),
    alt: 'Bathroom with floating timber vanity, large-format stone tiles and garden view',
  },

  /* --- Concept 09 · Architectural Studio & Client Lounge --------------- */
  c09Cover: {
    src: unsplash('1631248055158-edec7a3c072b'),
    alt: 'Studio client lounge with sculpted lounge chairs, a tall palm, marble floor and glazed meeting rooms',
  },
  c09Glass: {
    src: unsplash('1497366754035-f200968a6e72'),
    alt: 'Glass-partitioned meeting rooms along a polished workspace corridor',
  },
  c09Board: {
    src: unsplash('1462826303086-329426d1aef5'),
    alt: 'Long boardroom table beside floor-to-ceiling windows',
  },

  /* --- Concept 10 · Boutique Retail & Consultation Gallery ------------- */
  c10Cover: {
    src: unsplash('1441986300917-64674bd600d8'),
    alt: 'Boutique retail interior with timber display shelving and pendant lighting',
  },
  c10Seating: {
    src: unsplash('1551298370-9d3d53740c72'),
    alt: 'Two minimal chairs in ochre and sage against a warm taupe wall',
  },
  c10Floor: {
    src: unsplash('1497366811353-6870744d04b2'),
    alt: 'Open-plan floor with exposed ceiling, concrete floor and glazed façade',
  },

  /* --- About / Services / Contact -------------------------------------- */
  aboutScreen: {
    src: unsplash('1600573472592-401b489a3cdc'),
    alt: 'Perforated screen façade in white with vertical timber cladding, recalling a jaali',
  },
  aboutFunctional: {
    src: unsplash('1600489000022-c2086d79f9d4'),
    alt: 'Working kitchen with grey base cabinets, open shelving and window above the sink',
  },
  aboutAesthetic: {
    src: unsplash('1618221195710-dd6b41faaea6'),
    alt: 'Warm living room with low seating, clerestory glazing and earthy textiles',
  },
  aboutCeiling: {
    src: unsplash('1598928506311-c55ded91a20c'),
    alt: 'Living room under a coffered ceiling with built-in shelving around the media wall',
  },
  servicesHeader: {
    src: unsplash('1600210491892-03d54c0aaf87'),
    alt: 'Living room with arched black-framed windows and exposed timber beams',
  },
  contactDetail: {
    src: unsplash('1519710164239-da123dc03ef4'),
    alt: 'Quiet interior detail — a slim chair and olive branch in soft daylight',
  },
} satisfies Record<string, MediaAsset>;

export type MediaKey = keyof typeof mediaAssets;

export type ImageVariant = 'hero' | 'feature' | 'gallery' | 'thumb';

const variantWidths: Record<ImageVariant, { w: number; q: number; srcset: number[] }> = {
  hero: { w: 1600, q: 85, srcset: [800, 1200, 1600, 2200] },
  feature: { w: 1600, q: 85, srcset: [640, 960, 1280, 1600] },
  gallery: { w: 1200, q: 80, srcset: [640, 960, 1200] },
  thumb: { w: 400, q: 75, srcset: [240, 400] },
};

export interface ResolvedImage {
  src: string;
  srcSet?: string;
  alt: string;
}

const isUnsplash = (src: string) => src.startsWith('https://images.unsplash.com/');

const withParams = (src: string, w: number, q: number) =>
  `${src}?auto=format&fit=crop&w=${w}&q=${q}`;

/** Resolve a registry key into a ready-to-render image (src, srcSet, alt). */
export function resolveImage(key: MediaKey, variant: ImageVariant = 'feature'): ResolvedImage {
  const asset: MediaAsset = mediaAssets[key];
  if (!isUnsplash(asset.src)) return { src: asset.src, alt: asset.alt };

  const v = variantWidths[variant];
  return {
    src: withParams(asset.src, v.w, v.q),
    srcSet: v.srcset.map((w) => `${withParams(asset.src, w, v.q)} ${w}w`).join(', '),
    alt: asset.alt,
  };
}
