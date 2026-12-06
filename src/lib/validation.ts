import { z } from 'zod';

export const projectTypes = [
  'Modular Kitchen',
  'Complete Home Interiors',
  'Living Room Interiors',
  'Bedroom Interiors',
  'Wardrobes & Storage',
  'Commercial Interiors',
  'Home Renovation',
] as const;

export type ProjectType = (typeof projectTypes)[number];

export const budgetOptions = [
  'Prefer to discuss during consultation',
  'Under ₹5 Lakhs',
  '₹5 Lakhs – ₹10 Lakhs',
  '₹10 Lakhs – ₹20 Lakhs',
  '₹20 Lakhs+',
] as const;

const normalise = (value: string) =>
  value
    .toLowerCase()
    .replace(/&/g, 'and')
    .replace(/[^a-z]/g, '')
    .replace(/s$/, '');

/**
 * Resolve a loosely formatted value (e.g. "Modular Kitchens",
 * "wardrobes-and-storage") from a URL query parameter into a valid project type.
 */
export function resolveProjectType(value: string | null | undefined): ProjectType | '' {
  if (!value) return '';
  const target = normalise(value);
  return projectTypes.find((type) => normalise(type) === target) ?? '';
}

/** Accepts Indian mobile & landline formats: +91 98XXX XXXXX, 098XXXXXXXX, 0431 XXXXXXX. */
const isValidPhone = (value: string) => {
  if (!/^[+\d\s()-]+$/.test(value)) return false;
  const digits = value.replace(/\D/g, '');
  return digits.length >= 10 && digits.length <= 13;
};

export const enquirySchema = z.object({
  fullName: z
    .string()
    .trim()
    .min(2, 'Please enter your full name.')
    .max(80, 'Please keep your name under 80 characters.'),
  phone: z
    .string()
    .trim()
    .min(1, 'Please enter a phone number.')
    .refine(isValidPhone, 'Enter a valid phone number, e.g. +91 9XXXX XXXXX.'),
  email: z
    .string()
    .trim()
    .min(1, 'Please enter an email address.')
    .pipe(z.email('Enter a valid email address.')),
  projectType: z
    .string()
    .min(1, 'Please select a project type.')
    .refine((v) => (projectTypes as readonly string[]).includes(v), 'Please select a project type.'),
  location: z
    .string()
    .trim()
    .min(2, 'Please enter the project city or location.')
    .max(80, 'Please keep the location under 80 characters.'),
  budget: z.string(),
  message: z
    .string()
    .trim()
    .min(10, 'Please share a short brief (at least 10 characters).')
    .max(2000, 'Please keep the brief under 2000 characters.'),
});

export type EnquiryFormValues = z.infer<typeof enquirySchema>;

export const emptyEnquiry: EnquiryFormValues = {
  fullName: '',
  phone: '',
  email: '',
  projectType: '',
  location: '',
  budget: '',
  message: '',
};

/** Plain-text enquiry summary used in the POC preview and WhatsApp handoff. */
export function formatEnquiry(values: EnquiryFormValues): string {
  return [
    'Hello Yahweh Kitchens & Interiors,',
    '',
    "I'd like to discuss a project.",
    '',
    `Name: ${values.fullName}`,
    `Phone: ${values.phone}`,
    `Email: ${values.email}`,
    `Project type: ${values.projectType}`,
    `Location: ${values.location}`,
    `Budget: ${values.budget || 'Prefer to discuss during consultation'}`,
    '',
    'Brief:',
    values.message,
  ].join('\n');
}
