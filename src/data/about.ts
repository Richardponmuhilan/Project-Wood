export interface NumberedItem {
  number: string;
  title: string;
  description: string;
}

/** Home · Why Choose Us — five disciplined principles (no unverified claims). */
export const studioPrinciples: NumberedItem[] = [
  {
    number: '01',
    title: 'Functional Space Planning',
    description:
      'Every layout begins with how the space will be used — circulation, storage, daylight and daily routines — before any finish is chosen.',
  },
  {
    number: '02',
    title: 'Thoughtful Material Selection',
    description:
      'Materials are selected for how they perform in real conditions — heat, humidity and daily wear — as much as for how they look, so a premium finish lasts beyond the first impression.',
  },
  {
    number: '03',
    title: 'Design Consistency',
    description:
      'A single design language is carried across rooms, so kitchens, living spaces and bedrooms feel part of one composed home.',
  },
  {
    number: '04',
    title: 'Attention to Finishing Details',
    description:
      'A premium finish is decided in the details: edges, alignments, shadow gaps, handles and junctions are resolved deliberately, because they decide how finished a space feels.',
  },
  {
    number: '05',
    title: 'Structured Project Coordination',
    description:
      'Design, joinery and site work are sequenced through clear stages, keeping decisions documented and communication straightforward.',
  },
];

/** Proposed studio workflow — used on Home and About. */
export const processSteps: NumberedItem[] = [
  {
    number: '01',
    title: 'Initial Consultation',
    description:
      'A conversation about your space, routines, preferences and priorities, along with a review of drawings or site photographs.',
  },
  {
    number: '02',
    title: 'Space Planning',
    description:
      'Measured layouts that resolve circulation, storage, appliance positions and furniture placement before aesthetics are layered in.',
  },
  {
    number: '03',
    title: 'Design Development',
    description:
      'Visual direction, joinery details, ceiling and lighting concepts developed into a coherent design for each room.',
  },
  {
    number: '04',
    title: 'Material Selection',
    description:
      'Finishes, laminates, veneers, stone, hardware and lighting reviewed and confirmed against performance, maintenance and budget.',
  },
  {
    number: '05',
    title: 'Execution and Handover',
    description:
      'Coordinated manufacturing and on-site installation, finishing checks against the agreed details, then a walkthrough and handover of the finished space.',
  },
];

/** About · Design Philosophy — three pillars. */
export const philosophyPillars: NumberedItem[] = [
  {
    number: 'I',
    title: 'Proportion & Light',
    description:
      'Rooms feel right when their proportions are respected. We work with ceiling heights, window positions and daylight direction to decide where volume should open up and where it should feel intimate — then design artificial lighting to continue that intent after sunset.',
  },
  {
    number: 'II',
    title: 'Honest Materials',
    description:
      'Timber, stone, laminate, lacquer and metal each have a character and a practical limit. We prefer materials used for what they do well, detailed so their edges and joints are clean, and chosen to age gracefully rather than to impress only on the first day.',
  },
  {
    number: 'III',
    title: 'Everyday Ergonomics',
    description:
      'Beauty must survive daily life. Counter heights, drawer depths, wardrobe hanging lengths and switch positions are considered for the people who will use them every day, so a well-designed space also becomes an easy one to live in.',
  },
];

/** About · Approach to Interior Planning. */
export const planningPrinciples: NumberedItem[] = [
  {
    number: '01',
    title: 'Workflow & Kitchen Ergonomics',
    description:
      'Indian kitchens handle intensive daily cooking. We study how meals are prepared — wet and dry zones, grinding, tempering, storage of provisions and vessels — and plan the work triangle and counter zones around that routine.',
  },
  {
    number: '02',
    title: 'Storage Volume Optimisation',
    description:
      'Storage is planned room by room against what the household actually owns, using full ceiling heights, lofts, corners and under-utilised zones so the living areas remain open and uncluttered.',
  },
  {
    number: '03',
    title: 'Ventilation & Lighting Balance',
    description:
      'Cross-ventilation, chimney and exhaust positions, glare control and layered lighting are resolved together, keeping spaces comfortable through warm afternoons and pleasant through the evening.',
  },
  {
    number: '04',
    title: 'Cohesive Room Transitions',
    description:
      'Flooring changes, door heights, ceiling lines and material palettes are aligned at every threshold, so moving from room to room feels natural and the home reads as a single composition.',
  },
];
