import type { MediaKey } from '../config/mediaAssets';
import type { ProjectType } from '../lib/validation';

/**
 * ILLUSTRATIVE PORTFOLIO
 * ----------------------------------------------------------------------------
 * Every entry below is an illustrative design concept, NOT a completed Yahweh
 * Kitchens & Interiors project. When real projects are ready, replace the
 * entries (and their images in mediaAssets.ts) and set `isIllustrative: false`.
 */

export const projectCategories = [
  'Kitchens',
  'Living Rooms',
  'Bedrooms',
  'Complete Interiors',
  'Commercial Interiors',
] as const;

export type ProjectCategory = (typeof projectCategories)[number];
export type ProjectFilter = 'All' | ProjectCategory;

/** Maps a portfolio category to the Contact form project type. */
export const categoryToProjectType: Record<ProjectCategory, ProjectType> = {
  Kitchens: 'Modular Kitchen',
  'Living Rooms': 'Living Room Interiors',
  Bedrooms: 'Bedroom Interiors',
  'Complete Interiors': 'Complete Home Interiors',
  'Commercial Interiors': 'Commercial Interiors',
};

export interface Project {
  id: string;
  conceptNumber: string;
  title: string;
  category: ProjectCategory;
  isIllustrative: boolean;
  conceptLabel: string;
  spatialTheme: string;
  locationPlaceholder: string;
  summary: string;
  designNotes: string[];
  materialPalette: string[];
  coverImageKey: MediaKey;
  galleryImageKeys: MediaKey[];
}

const CONCEPT_LABEL = 'Illustrative Design Concept';
const LOCATION_PLACEHOLDER = 'Site location — to be confirmed';

export const projects: Project[] = [
  {
    id: 'warm-walnut-quartz-parallel-kitchen',
    conceptNumber: '01',
    title: 'Warm Walnut & Quartz Parallel Kitchen',
    category: 'Kitchens',
    isIllustrative: true,
    conceptLabel: CONCEPT_LABEL,
    spatialTheme: 'A daylight-led parallel kitchen built for daily Indian cooking',
    locationPlaceholder: LOCATION_PLACEHOLDER,
    summary:
      'Two facing runs separate the wet and dry zones of a working family kitchen. A continuous quartz counter, walnut-toned tall units and a garden-facing window keep the long, narrow plan feeling open and bright.',
    designNotes: [
      'Hob and chimney on the solid wall run; sink placed beneath the window for daylight and ventilation.',
      'Tall walnut-veneer units consolidate refrigerator, provisions and appliances at one end of the room.',
      'Deep drawers replace base shutters for pressure cookers, kadais and heavy vessels.',
      'Open timber shelves soften the wall run and keep everyday spices within reach.',
    ],
    materialPalette: ['Walnut Veneer', 'Honed White Quartz', 'Matte Ivory Laminate', 'Brushed Steel Hardware'],
    coverImageKey: 'c01Cover',
    galleryImageKeys: ['c01Cover', 'c01Detail', 'c01Shelf'],
  },
  {
    id: 'matte-slate-brass-island-kitchen',
    conceptNumber: '02',
    title: 'Matte Slate & Brass Island Culinary Space',
    category: 'Kitchens',
    isIllustrative: true,
    conceptLabel: CONCEPT_LABEL,
    spatialTheme: 'A deep, tonal island kitchen for an open-plan residence',
    locationPlaceholder: LOCATION_PLACEHOLDER,
    summary:
      'Matte slate cabinetry, a veined stone island and restrained brass accents turn the kitchen into the quiet anchor of an open-plan home, with a separate utility handling heavy-duty cooking out of sight.',
    designNotes: [
      'The island doubles as a breakfast counter and a serving point towards the dining zone.',
      'A timber-lined display niche breaks up the dark run and frames glassware and crockery.',
      'Brass is limited to taps, pulls and stool frames so the palette stays disciplined.',
      'Linear track lighting gives even task light along the island without visual clutter.',
    ],
    materialPalette: ['Matte Slate Lacquer', 'Veined White Stone', 'Brushed Brass Hardware', 'Smoked Oak Veneer'],
    coverImageKey: 'c02Cover',
    galleryImageKeys: ['c02Cover', 'c02Island', 'c02Brass'],
  },
  {
    id: 'travertine-teak-living-pavilion',
    conceptNumber: '03',
    title: 'Travertine & Teak Residence Living Pavilion',
    category: 'Living Rooms',
    isIllustrative: true,
    conceptLabel: CONCEPT_LABEL,
    spatialTheme: 'A garden-facing living pavilion in stone, teak and soft linen',
    locationPlaceholder: LOCATION_PLACEHOLDER,
    summary:
      'A textured stone wall and continuous teak panelling give the living pavilion a grounded, tactile character. Low seating faces the garden, while a concealed media wall keeps the room focused on light and landscape.',
    designNotes: [
      'Stone feature wall houses a slim media niche with fully concealed wiring.',
      'Teak panelling wraps from wall to ceiling to define the seating zone within an open plan.',
      'Sheer linen drapery filters strong afternoon light without darkening the room.',
      'Dining sits one step away, sharing the same timber language for continuity.',
    ],
    materialPalette: ['Travertine-Look Stone', 'Burmese Teak Veneer', 'Natural Linen', 'Honed Limestone Flooring'],
    coverImageKey: 'c03Cover',
    galleryImageKeys: ['c03Cover', 'c03Lounge', 'c03Dining'],
  },
  {
    id: 'minimalist-double-height-lounge',
    conceptNumber: '04',
    title: 'Minimalist Double-Height Lounge',
    category: 'Living Rooms',
    isIllustrative: true,
    conceptLabel: CONCEPT_LABEL,
    spatialTheme: 'Volume, verticality and calm in a double-height hall',
    locationPlaceholder: LOCATION_PLACEHOLDER,
    summary:
      'A double-height hall is allowed to breathe: minimal furniture, a full-height stone fireplace wall and a mezzanine overlooking the lounge let the volume itself become the feature, with warm lamp light bringing the scale down to human comfort in the evening.',
    designNotes: [
      'Furniture is kept low so the eye travels upward to the full height of the room.',
      'A stone-clad chimney breast runs the full height of the room, anchoring the volume.',
      'Layered floor and table lamps create intimate pools of light within the large volume.',
      'Tall drapery is mounted at ceiling level to exaggerate verticality.',
    ],
    materialPalette: ['Light Oak Flooring', 'Lime-Plaster Walls', 'Bouclé Upholstery', 'Blackened Steel'],
    coverImageKey: 'c04Cover',
    galleryImageKeys: ['c04Cover', 'c04Evening', 'c04Daylight'],
  },
  {
    id: 'fluted-oak-linen-master-suite',
    conceptNumber: '05',
    title: 'Fluted Oak & Linen Master Suite',
    category: 'Bedrooms',
    isIllustrative: true,
    conceptLabel: CONCEPT_LABEL,
    spatialTheme: 'A warm, enveloping master suite in timber and linen',
    locationPlaceholder: LOCATION_PLACEHOLDER,
    summary:
      'A low solid-oak platform bed, textured plaster walls and layered linen give the master suite a calm, resort-like stillness. Integrated bedside storage, concealed cove lighting and a low console keep surfaces clear and the mood restful.',
    designNotes: [
      'Bed-back panelling extends into floating bedside units with integrated reading lights.',
      'Cove lighting along the bed wall gives a soft, indirect glow for the evening.',
      'A low oak console provides dressing-area storage without a bulky wardrobe in view.',
      'Window seating creates a quiet reading corner facing the garden.',
    ],
    materialPalette: ['Fluted Oak Panelling', 'Stonewashed Linen', 'Warm Bronze Accents', 'Terracotta Plaster'],
    coverImageKey: 'c05Cover',
    galleryImageKeys: ['c05Cover', 'c05Bed', 'c05Console'],
  },
  {
    id: 'quiet-monochrome-guest-sanctuary',
    conceptNumber: '06',
    title: 'Quiet Monochrome Guest Sanctuary',
    category: 'Bedrooms',
    isIllustrative: true,
    conceptLabel: CONCEPT_LABEL,
    spatialTheme: 'A restrained, hotel-calm guest room in charcoal and ivory',
    locationPlaceholder: LOCATION_PLACEHOLDER,
    summary:
      'A disciplined monochrome palette gives the guest bedroom a calm, hotel-like composure. A charcoal headboard wall, textured plaster and a single rust accent keep the room characterful while remaining easy to maintain.',
    designNotes: [
      'Charcoal bed wall absorbs light and visually anchors the room.',
      'Compact wall-hung bedside units keep the floor clear for easy cleaning.',
      'Sliding glass doors open the room to a small balcony for cross-ventilation.',
      'Wardrobe shutters are colour-matched to the walls so storage recedes.',
    ],
    materialPalette: ['Charcoal Matte Laminate', 'Micro-Concrete Finish', 'Ivory Cotton', 'Rust Linen Accent'],
    coverImageKey: 'c06Cover',
    galleryImageKeys: ['c06Cover', 'c06Texture', 'c06Window'],
  },
  {
    id: 'contemporary-3bhk-urban-residence',
    conceptNumber: '07',
    title: 'Contemporary 3BHK Urban Residence',
    category: 'Complete Interiors',
    isIllustrative: true,
    conceptLabel: CONCEPT_LABEL,
    spatialTheme: 'One continuous material language across a city apartment',
    locationPlaceholder: LOCATION_PLACEHOLDER,
    summary:
      'A complete apartment concept where kitchen, dining, bedrooms and storage share one restrained palette of white surfaces, warm timber and black metal accents, so the home reads as a single, considered whole.',
    designNotes: [
      'An open kitchen with island seating connects directly to the dining zone.',
      'Black-framed glazed partitions borrow light deep into the plan.',
      'Flush timber wardrobes with slim pulls are repeated in every bedroom for consistency.',
      'Ceiling and lighting layouts are coordinated room-to-room before joinery is detailed.',
    ],
    materialPalette: ['White Lacquer', 'Natural Oak Veneer', 'Black Powder-Coated Metal', 'Marble-Look Quartz'],
    coverImageKey: 'c07Cover',
    galleryImageKeys: ['c07Cover', 'c07Kitchen', 'c07Wardrobe'],
  },
  {
    id: 'warm-minimalist-villa-interior',
    conceptNumber: '08',
    title: 'Warm Minimalist Villa Interior',
    category: 'Complete Interiors',
    isIllustrative: true,
    conceptLabel: CONCEPT_LABEL,
    spatialTheme: 'Courtyard living, natural light and quiet timber detailing',
    locationPlaceholder: LOCATION_PLACEHOLDER,
    summary:
      'An independent villa organised around a central courtyard. Large sliding openings, floating timber stairs and stone-lined bathrooms let daylight and greenery shape the experience of every room.',
    designNotes: [
      'Living spaces open fully to the courtyard for cross-ventilation in warm months.',
      'A floating timber staircase with glass balustrade keeps sightlines open.',
      'Bathrooms use large-format stone tiles and wall-hung timber vanities for easy upkeep.',
      'A deliberately limited palette repeats from the entrance to the private rooms.',
    ],
    materialPalette: ['Teak Veneer', 'Large-Format Stone Tile', 'Clear Glass Balustrade', 'Lime-Wash Walls'],
    coverImageKey: 'c08Cover',
    galleryImageKeys: ['c08Cover', 'c08Stair', 'c08Bath'],
  },
  {
    id: 'architectural-studio-client-lounge',
    conceptNumber: '09',
    title: 'Architectural Studio & Client Lounge',
    category: 'Commercial Interiors',
    isIllustrative: true,
    conceptLabel: CONCEPT_LABEL,
    spatialTheme: 'A calm professional workspace with a welcoming client lounge',
    locationPlaceholder: LOCATION_PLACEHOLDER,
    summary:
      'A professional studio that balances focused work and client hospitality. A soft lounge greets visitors, glazed meeting rooms keep the team visible yet quiet, and a long boardroom table anchors presentations.',
    designNotes: [
      'The client lounge sits at the entry, separating visitors from focused work areas.',
      'Glass partitions with slim black frames preserve daylight and openness.',
      'Acoustic finishes in meeting rooms keep conversations private.',
      'Durable, low-maintenance flooring and surfaces suited to daily commercial use.',
    ],
    materialPalette: ['Black-Framed Glazing', 'Acoustic Fabric Panels', 'Oak Veneer Joinery', 'Polished Concrete'],
    coverImageKey: 'c09Cover',
    galleryImageKeys: ['c09Cover', 'c09Glass', 'c09Board'],
  },
  {
    id: 'boutique-retail-consultation-gallery',
    conceptNumber: '10',
    title: 'Boutique Retail & Consultation Gallery',
    category: 'Commercial Interiors',
    isIllustrative: true,
    conceptLabel: CONCEPT_LABEL,
    spatialTheme: 'A gallery-like retail floor with a quiet consultation corner',
    locationPlaceholder: LOCATION_PLACEHOLDER,
    summary:
      'A boutique retail environment where product is displayed like an exhibition. Timber shelving and pendant lighting draw customers through the floor towards a calm consultation corner for one-to-one conversations.',
    designNotes: [
      'Perimeter timber display systems keep the centre of the floor open for movement.',
      'Pendant and track lighting are tuned to highlight product without glare.',
      'A consultation corner with soft seating offers a quieter setting for detailed discussions.',
      'Exposed services and concrete surfaces keep the shell robust and easy to maintain.',
    ],
    materialPalette: ['Smoked Pine Shelving', 'Exposed Concrete', 'Ochre & Sage Upholstery', 'Matte Black Fixtures'],
    coverImageKey: 'c10Cover',
    galleryImageKeys: ['c10Cover', 'c10Seating', 'c10Floor'],
  },
];

/** Projects shown on the Home page, one per category plus a villa. */
export const featuredProjectIds = [
  'matte-slate-brass-island-kitchen',
  'minimalist-double-height-lounge',
  'fluted-oak-linen-master-suite',
  'warm-minimalist-villa-interior',
  'architectural-studio-client-lounge',
];

export const getProjectById = (id: string) => projects.find((p) => p.id === id);

export const featuredProjects = featuredProjectIds
  .map(getProjectById)
  .filter((p): p is Project => Boolean(p));
