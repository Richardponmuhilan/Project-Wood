import type { MediaKey } from '../config/mediaAssets';
import type { ProjectType } from '../lib/validation';

export interface ServiceHighlight {
  label: string;
  text: string;
  /** Conditions that scope the highlight, shown in smaller type. */
  qualifier: string;
}

export interface Service {
  id: string;
  slug: string;
  number: string;
  title: string;
  /** Matching option in the Contact form "Project Type" select. */
  enquiryType: ProjectType;
  shortSummary: string;
  editorialDescription: string;
  designConsiderations: string[];
  functionalBenefits: string[];
  idealApplications: string[];
  /** Optional studio capability callout, always shown with its qualifier. */
  highlight?: ServiceHighlight;
  imageKey: MediaKey;
}

export const services: Service[] = [
  {
    id: 'svc-modular-kitchens',
    slug: 'modular-kitchens',
    number: '01',
    title: 'Modular Kitchens',
    enquiryType: 'Modular Kitchen',
    shortSummary:
      'Parallel, L-shaped, U-shaped and island kitchens planned around the way you actually cook.',
    editorialDescription:
      'The kitchen is the hardest-working room in an Indian home: daily tempering, pressure cooking, grinding and storage for everything from spices to bulk provisions. We plan modular kitchens from that reality outward, beginning with the work triangle between hob, sink and refrigerator, then layering storage, ventilation and finishes chosen to withstand heat, moisture and years of use. Every shutter edge, handle line and counter junction is detailed to a premium finish, so the kitchen looks composed on the first day and feels effortless to work in for years after.',
    designConsiderations: [
      'Layout selection — parallel, L-shaped, U-shaped or island — based on room proportions and circulation',
      'Ergonomic work triangle and counter heights suited to the primary cook',
      'Chimney placement, ventilation and heat-resistant zones around the hob',
      'Moisture-resistant carcass materials and finishes near the sink and utility',
      'Tall units, corner solutions and drawer systems for provisions and vessels',
      'Task lighting beneath wall units and planned electrical points for appliances',
    ],
    functionalBenefits: [
      'Shorter, more natural movement between preparation, cooking and cleaning',
      'Clearly zoned storage so everyday items stay within easy reach',
      'Surfaces and edges selected for straightforward cleaning',
      'A cohesive look that connects the kitchen to adjoining dining and living areas',
    ],
    idealApplications: ['New apartments', 'Independent houses', 'Kitchen renovations', 'Villa kitchens'],
    highlight: {
      label: '20-Day Modular Kitchen Delivery',
      text: 'For standard modular kitchen configurations, the studio works to a streamlined 20-day delivery window.',
      qualifier:
        'Counted from final design sign-off and subject to site readiness. Bespoke configurations, civil or electrical work, and full-home interiors follow individually agreed schedules.',
    },
    imageKey: 'serviceModularKitchen',
  },
  {
    id: 'svc-complete-home',
    slug: 'complete-home-interiors',
    number: '02',
    title: 'Complete Home Interiors',
    enquiryType: 'Complete Home Interiors',
    shortSummary:
      'Cohesive, end-to-end residential interiors — one spatial idea carried through every room.',
    editorialDescription:
      'A home feels resolved when every room belongs to the same story. Complete home interiors bring space planning, material palettes, ceiling and lighting design, joinery and furnishing direction under a single coordinated approach. Instead of treating rooms as separate purchases, we develop the home as one composition, so transitions feel natural and the same premium finish carries from the entrance to the last bedroom.',
    designConsiderations: [
      'Whole-home space planning and furniture layouts before any joinery is detailed',
      'A unified material and colour palette applied across rooms',
      'Coordinated false ceiling, lighting and electrical layouts',
      'Storage strategy across kitchen, bedrooms, utility and foyer',
      'Thresholds and transitions between flooring, walls and openings',
      'Sequenced execution planning across trades',
    ],
    functionalBenefits: [
      'One coherent design language instead of disconnected rooms',
      'Fewer coordination gaps between design, joinery and site work',
      'Storage planned for the household as a whole',
      'A clear picture of the finished home before execution begins',
    ],
    idealApplications: ['2BHK, 3BHK & 4BHK apartments', 'Independent houses', 'Villas', 'Full renovations'],
    imageKey: 'serviceCompleteHome',
  },
  {
    id: 'svc-living-room',
    slug: 'living-room-interiors',
    number: '03',
    title: 'Living Room Interiors',
    enquiryType: 'Living Room Interiors',
    shortSummary:
      'Gathering spaces shaped by proportion, layered light and considered focal walls.',
    editorialDescription:
      'The living room is where a home receives family and guests, so it needs to be generous without feeling empty and refined without feeling formal. We zone the space for conversation, viewing and display, and design the bespoke elements that give the room its character: TV and display units, feature wall panelling, false ceilings and a lighting plan that moves gracefully from bright daytime use to a calm evening atmosphere.',
    designConsiderations: [
      'Spatial zoning for seating, media, display and circulation',
      'Bespoke TV and display units with concealed cable management',
      'Focal wall treatments — panelling, fluting, stone or textured finishes',
      'False ceiling profiles integrated with ambient, accent and cove lighting',
      'Daylight, glare and window treatments',
      'Room-wide material balance between soft and hard surfaces',
    ],
    functionalBenefits: [
      'A clear focal point without visual clutter',
      'Media equipment and wiring neatly concealed',
      'Lighting scenes suited to everyday living and entertaining',
      'Comfortable movement between living, dining and entry',
    ],
    idealApplications: ['Apartment living rooms', 'Formal & family lounges', 'Double-height halls', 'Living-dining spaces'],
    imageKey: 'serviceLivingRoom',
  },
  {
    id: 'svc-bedroom',
    slug: 'bedroom-interiors',
    number: '04',
    title: 'Bedroom Interiors',
    enquiryType: 'Bedroom Interiors',
    shortSummary:
      'Restful, uncluttered bedrooms with custom bed backs, integrated storage and warm light.',
    editorialDescription:
      'A bedroom should quiet the mind. We design bedrooms as calm, uncluttered sanctuaries where storage is built in rather than added on, surfaces are soft to the touch, and lighting is warm and dimmable. Custom bed backs, integrated bedside storage, study or dressing niches and carefully placed wardrobes are planned together, so the room stays serene even with everything a household needs within it.',
    designConsiderations: [
      'Bed placement relative to windows, doors and ventilation',
      'Custom bed-back panelling with integrated reading lights',
      'Bedside storage and charging points planned into the joinery',
      'Warm, layered and dimmable lighting with minimal glare',
      'Soft finishes and textiles that support acoustic comfort',
      'Optional study, dressing or reading corners',
    ],
    functionalBenefits: [
      'A calmer room with less visible clutter',
      'Storage that is convenient without dominating the space',
      'Lighting suited to reading, dressing and rest',
      'A personal space that still belongs to the wider home',
    ],
    idealApplications: ['Master suites', "Children's rooms", 'Guest bedrooms', "Parents' rooms"],
    imageKey: 'serviceBedroom',
  },
  {
    id: 'svc-wardrobes',
    slug: 'wardrobes-and-storage',
    number: '05',
    title: 'Wardrobes and Storage',
    enquiryType: 'Wardrobes & Storage',
    shortSummary:
      'Floor-to-ceiling wardrobes, walk-in closets and organised storage for every room.',
    editorialDescription:
      'Good storage is invisible until you need it. We design hinged and sliding wardrobes, walk-in closets, loft units and utility storage with internal layouts planned around what each family member actually stores — saris and formal wear, everyday clothing, linen, luggage and seasonal items. Shutter finishes, handles and proportions are chosen so large storage walls read as calm architectural surfaces rather than bulky furniture.',
    designConsiderations: [
      'Hinged versus sliding shutters based on room width and circulation',
      'Internal layouts — hanging heights, drawers, shelves and accessories',
      'Dedicated provisions for long garments, linen and luggage',
      'Loft and overhead storage proportioned to ceiling height',
      'Utility, foyer and under-stair storage opportunities',
      'Shutter finishes, edge banding and handle profiles detailed for a premium finish',
    ],
    functionalBenefits: [
      'More usable storage from the same floor area',
      'Everyday items organised and easy to find',
      'Large storage walls that feel calm and built in',
      'Less clutter across bedrooms and living spaces',
    ],
    idealApplications: ['Bedroom wardrobes', 'Walk-in closets', 'Foyer & utility storage', 'Loft units'],
    imageKey: 'serviceWardrobe',
  },
  {
    id: 'svc-commercial',
    slug: 'commercial-interiors',
    number: '06',
    title: 'Commercial Interiors',
    enquiryType: 'Commercial Interiors',
    shortSummary:
      'Workspaces, showrooms and reception areas planned for function, brand and durability.',
    editorialDescription:
      'Commercial interiors carry two responsibilities: they must work hard every day, and they must communicate the character of the business to every visitor. We plan offices, retail showrooms, consultation spaces and reception areas around workflow and customer movement first, then express the brand through materials, lighting and joinery that are specified to stand up to commercial use.',
    designConsiderations: [
      'Workflow, team zoning and customer circulation',
      'Reception and first-impression areas aligned with brand identity',
      'Display systems, consultation zones and storage for retail',
      'Durable, easy-maintenance materials for heavy daily use',
      'Lighting suited to tasks, display and atmosphere',
      'Coordination of electrical, data and service requirements',
    ],
    functionalBenefits: [
      'Layouts that support how teams and customers actually move',
      'A consistent, recognisable brand environment',
      'Finishes chosen for longevity and easy upkeep',
      'Clear separation of public, working and back-of-house zones',
    ],
    idealApplications: ['Offices & studios', 'Retail showrooms', 'Clinics & consultation rooms', 'Reception areas'],
    imageKey: 'serviceCommercial',
  },
];

export const getServiceBySlug = (slug: string) => services.find((s) => s.slug === slug);
