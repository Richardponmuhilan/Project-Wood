import { useEffect, useId, useMemo, useRef, useState, type ReactNode } from 'react';
import { useSearchParams } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronDown, Mail, MapPin, Phone } from 'lucide-react';
import { PageHeader } from '../components/ui/PageHeader';
import { Button } from '../components/ui/Button';
import { WhatsAppButton } from '../components/ui/WhatsAppButton';
import { EditorialImage } from '../components/ui/EditorialImage';
import { Reveal } from '../components/ui/Reveal';
import { InstagramGlyph } from '../assets/InstagramGlyph';
import { locationLine, siteConfig } from '../config/siteConfig';
import { getProjectById } from '../data/projects';
import {
  budgetOptions,
  emptyEnquiry,
  enquirySchema,
  formatEnquiry,
  projectTypes,
  resolveProjectType,
  type EnquiryFormValues,
} from '../lib/validation';
import { useDocumentMeta } from '../hooks/useDocumentMeta';

const ease = [0.22, 1, 0.36, 1] as const;

/* ------------------------------------------------------------------------ */
/*  Field shell                                                              */
/* ------------------------------------------------------------------------ */

interface FieldProps {
  id: string;
  label: string;
  required?: boolean;
  error?: string;
  hint?: string;
  className?: string;
  children: ReactNode;
}

function Field({ id, label, required, error, hint, className = '', children }: FieldProps) {
  return (
    <div className={className}>
      <label htmlFor={id} className="eyebrow block text-[0.64rem] text-stone">
        {label}
        {required ? (
          <span aria-hidden="true" className="ml-1 text-bronze">
            *
          </span>
        ) : (
          <span className="ml-2 normal-case tracking-normal text-stone/70">(optional)</span>
        )}
      </label>
      {children}
      {hint && !error && (
        <p id={`${id}-hint`} className="mt-2 text-xs text-stone">
          {hint}
        </p>
      )}
      {error && (
        <p id={`${id}-error`} role="alert" className="mt-2 text-xs text-rust">
          {error}
        </p>
      )}
    </div>
  );
}

const describedBy = (id: string, error?: string, hint?: string) =>
  error ? `${id}-error` : hint ? `${id}-hint` : undefined;

/* ------------------------------------------------------------------------ */
/*  POC preview panel                                                        */
/* ------------------------------------------------------------------------ */

function EnquiryPreview({
  values,
  onEdit,
  onReset,
}: {
  values: EnquiryFormValues;
  onEdit: () => void;
  onReset: () => void;
}) {
  const headingRef = useRef<HTMLHeadingElement>(null);
  const message = formatEnquiry(values);

  useEffect(() => {
    headingRef.current?.focus();
  }, []);

  const rows: Array<[string, string]> = [
    ['Name', values.fullName],
    ['Phone', values.phone],
    ['Email', values.email],
    ['Project type', values.projectType],
    ['Location', values.location],
    ['Budget', values.budget || 'Prefer to discuss during consultation'],
  ];

  return (
    <motion.section
      aria-labelledby="preview-title"
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.6, ease }}
      className="border hairline bg-sand"
    >
      <div className="border-b hairline px-6 py-6 md:px-10">
        <p className="inline-flex items-center gap-2 border border-bronze/50 px-2.5 py-1.5 text-[0.62rem] font-semibold uppercase tracking-[0.18em] text-bronze-dark">
          <span aria-hidden="true" className="h-1.5 w-1.5 rotate-45 bg-bronze" />
          POC Demo Preview
        </p>
        <h2 ref={headingRef} id="preview-title" tabIndex={-1} className="display-md mt-5 text-ink focus:outline-none">
          Your Enquiry Summary
        </h2>
        <p className="mt-4 max-w-xl text-[0.92rem] leading-relaxed text-ink/80">
          <strong className="font-semibold">This enquiry has not been sent.</strong> Live email and CRM submission is
          disabled in this concept build. The form is ready to connect to the studio’s preferred backend, Formspree or
          API endpoint. Meanwhile, you can continue the conversation on WhatsApp using the message below.
        </p>
      </div>

      <dl className="grid px-6 md:grid-cols-2 md:gap-x-10 md:px-10">
        {rows.map(([label, value]) => (
          <div key={label} className="border-b hairline py-4">
            <dt className="eyebrow text-[0.6rem] text-stone">{label}</dt>
            <dd className="mt-1.5 break-words text-[0.95rem] text-ink">{value}</dd>
          </div>
        ))}
        <div className="border-b hairline py-4 md:col-span-2">
          <dt className="eyebrow text-[0.6rem] text-stone">Project brief</dt>
          <dd className="mt-1.5 whitespace-pre-line break-words text-[0.95rem] leading-relaxed text-ink">
            {values.message}
          </dd>
        </div>
      </dl>

      <div className="px-6 py-8 md:px-10">
        <h3 className="eyebrow font-sans text-[0.64rem] text-stone">WhatsApp message preview</h3>
        <pre className="mt-3 max-h-64 overflow-auto whitespace-pre-wrap border hairline bg-ivory p-4 font-sans text-[0.82rem] leading-relaxed text-ink/85">
          {message}
        </pre>
        <div className="mt-6 flex flex-col gap-4 sm:flex-row sm:flex-wrap sm:items-start">
          <WhatsAppButton message={message} label="Continue via WhatsApp (Preview Message)" />
        </div>
        <div className="mt-8 flex flex-wrap gap-x-8 gap-y-2 border-t hairline pt-6">
          <Button variant="text" onClick={onEdit}>
            Edit Enquiry
          </Button>
          <Button variant="text" onClick={onReset}>
            Start a New Enquiry
          </Button>
        </div>
      </div>
    </motion.section>
  );
}

/* ------------------------------------------------------------------------ */
/*  Page                                                                     */
/* ------------------------------------------------------------------------ */

export default function Contact() {
  useDocumentMeta({
    title: 'Contact & Consultation',
    description:
      'Start a design conversation with Yahweh Kitchens & Interiors — modular kitchens, home interiors and commercial spaces in Tiruchirappalli and across Tamil Nadu.',
    path: '/contact',
  });

  const [searchParams] = useSearchParams();
  const conceptRef = getProjectById(searchParams.get('concept') ?? '');
  const prefilledType = resolveProjectType(searchParams.get('projectType'));

  const defaults = useMemo<EnquiryFormValues>(
    () => ({
      ...emptyEnquiry,
      projectType: prefilledType,
      message: conceptRef
        ? `I'm interested in a space similar to Concept ${conceptRef.conceptNumber}: ${conceptRef.title}.\n\n`
        : '',
    }),
    [prefilledType, conceptRef],
  );

  const {
    register,
    handleSubmit,
    reset,
    getValues,
    formState: { errors, isSubmitting },
  } = useForm<EnquiryFormValues>({
    resolver: zodResolver(enquirySchema),
    defaultValues: defaults,
    mode: 'onTouched',
  });

  // Re-apply query-param prefills when arriving via a different link.
  useEffect(() => {
    reset(defaults);
  }, [defaults, reset]);

  const [submitted, setSubmitted] = useState<EnquiryFormValues | null>(null);
  const formTopRef = useRef<HTMLDivElement>(null);
  const uid = useId();
  const fid = (name: string) => `${uid}-${name}`;

  const scrollToFormTop = () => {
    const top = formTopRef.current;
    if (!top) return;
    const y = top.getBoundingClientRect().top + window.scrollY - 120;
    window.scrollTo({ top: y, behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
  };

  const onSubmit = (values: EnquiryFormValues) => {
    setSubmitted(values);
    scrollToFormTop();
  };

  const onEdit = () => {
    const values = submitted ?? getValues();
    setSubmitted(null);
    reset(values);
  };

  const onReset = () => {
    setSubmitted(null);
    reset(emptyEnquiry);
    scrollToFormTop();
  };

  const { contact, location, socials } = siteConfig;

  return (
    <>
      <PageHeader
        eyebrow="Contact"
        title={
          <>
            Begin a Design <em className="italic text-bronze-dark">Conversation.</em>
          </>
        }
        intro="Homeowners and commercial clients in Tiruchirappalli and the surrounding regions are welcome to share a brief, a floor plan or simply an idea. Every project starts with a conversation."
      />

      <section aria-label="Consultation enquiry" className="bg-ivory pb-20 md:pb-28 lg:pb-36">
        <div className="container-editorial grid gap-16 lg:grid-cols-12 lg:gap-10">
          {/* Form / preview */}
          <div ref={formTopRef} className="lg:col-span-7">
            <AnimatePresence mode="wait" initial={false}>
              {submitted ? (
                <EnquiryPreview key="preview" values={submitted} onEdit={onEdit} onReset={onReset} />
              ) : (
                <motion.div
                  key="form"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.4, ease }}
                >
                  <div className="flex flex-col gap-4 border-y hairline py-5 sm:flex-row sm:items-center sm:justify-between">
                    <h2 className="font-display text-[1.6rem] leading-tight text-ink">Consultation Enquiry</h2>
                    <p className="inline-flex items-center gap-2 self-start border border-bronze/50 px-2.5 py-1.5 text-[0.62rem] font-semibold uppercase tracking-[0.18em] text-bronze-dark sm:self-auto">
                      <span aria-hidden="true" className="h-1.5 w-1.5 rotate-45 bg-bronze" />
                      Interactive POC Demo
                    </p>
                  </div>
                  <p className="mt-5 text-[0.88rem] leading-relaxed text-stone">
                    This form validates your details and previews a structured enquiry. In this concept build, nothing is
                    transmitted or stored.
                  </p>

                  {conceptRef && (
                    <p className="mt-6 border-l-2 border-bronze bg-sand px-5 py-4 text-[0.88rem] text-ink/85">
                      Referencing illustrative concept{' '}
                      <strong className="font-semibold">
                        {conceptRef.conceptNumber} · {conceptRef.title}
                      </strong>
                    </p>
                  )}

                  <form
                    noValidate
                    onSubmit={handleSubmit(onSubmit)}
                    aria-describedby={`${uid}-required-note`}
                    className="mt-10 grid gap-x-8 gap-y-9 md:grid-cols-2"
                  >
                    <Field id={fid('name')} label="Full Name" required error={errors.fullName?.message}>
                      <input
                        id={fid('name')}
                        type="text"
                        autoComplete="name"
                        className="field-input"
                        aria-invalid={errors.fullName ? 'true' : 'false'}
                        aria-required="true"
                        aria-describedby={describedBy(fid('name'), errors.fullName?.message)}
                        {...register('fullName')}
                      />
                    </Field>

                    <Field
                      id={fid('phone')}
                      label="Phone Number"
                      required
                      error={errors.phone?.message}
                      hint="Include country code if outside India."
                    >
                      <input
                        id={fid('phone')}
                        type="tel"
                        inputMode="tel"
                        autoComplete="tel"
                        placeholder="+91"
                        className="field-input"
                        aria-invalid={errors.phone ? 'true' : 'false'}
                        aria-required="true"
                        aria-describedby={describedBy(
                          fid('phone'),
                          errors.phone?.message,
                          'Include country code if outside India.',
                        )}
                        {...register('phone')}
                      />
                    </Field>

                    <Field id={fid('email')} label="Email Address" required error={errors.email?.message}>
                      <input
                        id={fid('email')}
                        type="email"
                        inputMode="email"
                        autoComplete="email"
                        className="field-input"
                        aria-invalid={errors.email ? 'true' : 'false'}
                        aria-required="true"
                        aria-describedby={describedBy(fid('email'), errors.email?.message)}
                        {...register('email')}
                      />
                    </Field>

                    <Field id={fid('type')} label="Project Type" required error={errors.projectType?.message}>
                      <div className="relative">
                        <select
                          id={fid('type')}
                          className="field-input appearance-none pr-8"
                          aria-invalid={errors.projectType ? 'true' : 'false'}
                          aria-required="true"
                          aria-describedby={describedBy(fid('type'), errors.projectType?.message)}
                          {...register('projectType')}
                        >
                          <option value="" disabled>
                            Select a project type
                          </option>
                          {projectTypes.map((type) => (
                            <option key={type} value={type}>
                              {type}
                            </option>
                          ))}
                        </select>
                        <ChevronDown
                          aria-hidden="true"
                          strokeWidth={1.5}
                          className="pointer-events-none absolute right-0 top-1/2 h-4 w-4 -translate-y-1/2 text-stone"
                        />
                      </div>
                    </Field>

                    <Field id={fid('location')} label="Project Location / City" required error={errors.location?.message}>
                      <input
                        id={fid('location')}
                        type="text"
                        autoComplete="address-level2"
                        placeholder="e.g. Tiruchirappalli"
                        className="field-input"
                        aria-invalid={errors.location ? 'true' : 'false'}
                        aria-required="true"
                        aria-describedby={describedBy(fid('location'), errors.location?.message)}
                        {...register('location')}
                      />
                    </Field>

                    <Field id={fid('budget')} label="Estimated Budget">
                      <div className="relative">
                        <select id={fid('budget')} className="field-input appearance-none pr-8" {...register('budget')}>
                          <option value="">Select a range</option>
                          {budgetOptions.map((option) => (
                            <option key={option} value={option}>
                              {option}
                            </option>
                          ))}
                        </select>
                        <ChevronDown
                          aria-hidden="true"
                          strokeWidth={1.5}
                          className="pointer-events-none absolute right-0 top-1/2 h-4 w-4 -translate-y-1/2 text-stone"
                        />
                      </div>
                    </Field>

                    <Field
                      id={fid('message')}
                      label="Project Brief / Message"
                      required
                      error={errors.message?.message}
                      className="md:col-span-2"
                    >
                      <textarea
                        id={fid('message')}
                        rows={5}
                        placeholder="Tell us about the space, the rooms involved, your timeline and anything you’d like to change."
                        className="field-input resize-y leading-relaxed"
                        aria-invalid={errors.message ? 'true' : 'false'}
                        aria-required="true"
                        aria-describedby={describedBy(fid('message'), errors.message?.message)}
                        {...register('message')}
                      />
                    </Field>

                    <div className="flex flex-col gap-5 md:col-span-2 md:flex-row md:items-center md:justify-between">
                      <p id={`${uid}-required-note`} className="text-xs text-stone">
                        <span aria-hidden="true" className="text-bronze">
                          *
                        </span>{' '}
                        Required fields. Submitting shows a preview — no data leaves your browser.
                      </p>
                      <Button type="submit" variant="dark" arrow disabled={isSubmitting}>
                        Preview Enquiry
                      </Button>
                    </div>
                  </form>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Direct contact */}
          <aside aria-labelledby="direct-title" className="lg:col-span-4 lg:col-start-9">
            <div className="lg:sticky lg:top-[calc(var(--nav-height)+2rem)]">
              <EditorialImage imageKey="contactDetail" variant="gallery" aspect="aspect-[3/2]" sizes="(min-width: 1024px) 30vw, 100vw" />
              <h2 id="direct-title" className="mt-10 font-display text-[1.6rem] leading-tight text-ink">
                Direct Contact
              </h2>
              <address className="mt-6 not-italic">
                <ul className="border-t hairline">
                  <li className="flex gap-4 border-b hairline py-5">
                    <Phone aria-hidden="true" strokeWidth={1.5} className="mt-0.5 h-4 w-4 shrink-0 text-bronze" />
                    <div>
                      <p className="eyebrow text-[0.6rem] text-stone">Phone</p>
                      {contact.phoneHref ? (
                        <a
                          href={contact.phoneHref}
                          className="mt-1.5 inline-block text-ink transition-colors hover:text-bronze-dark"
                        >
                          {contact.phoneDisplay}
                        </a>
                      ) : (
                        <p className="mt-1.5 italic text-stone">{contact.phoneDisplay}</p>
                      )}
                    </div>
                  </li>
                  <li className="flex gap-4 border-b hairline py-5">
                    <Mail aria-hidden="true" strokeWidth={1.5} className="mt-0.5 h-4 w-4 shrink-0 text-bronze" />
                    <div className="min-w-0">
                      <p className="eyebrow text-[0.6rem] text-stone">Email</p>
                      {contact.emailHref ? (
                        <a
                          href={contact.emailHref}
                          className="mt-1.5 inline-block break-all text-ink transition-colors hover:text-bronze-dark"
                        >
                          {contact.emailDisplay}
                        </a>
                      ) : (
                        <p className="mt-1.5 break-words italic text-stone">{contact.emailDisplay}</p>
                      )}
                    </div>
                  </li>
                  <li className="flex gap-4 border-b hairline py-5">
                    <InstagramGlyph className="mt-0.5 h-4 w-4 shrink-0 text-bronze" />
                    <div>
                      <p className="eyebrow text-[0.6rem] text-stone">Instagram</p>
                      <a
                        href={socials.instagramUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-1.5 inline-block text-ink transition-colors hover:text-bronze-dark"
                      >
                        {socials.instagramHandle}
                        <span className="sr-only"> (opens in a new tab)</span>
                      </a>
                    </div>
                  </li>
                  <li className="flex gap-4 border-b hairline py-5">
                    <MapPin aria-hidden="true" strokeWidth={1.5} className="mt-0.5 h-4 w-4 shrink-0 text-bronze" />
                    <div>
                      <p className="eyebrow text-[0.6rem] text-stone">Studio</p>
                      <p className="mt-1.5 text-ink">
                        {locationLine}, {location.country}
                      </p>
                      {!location.isAddressConfirmed && (
                        <p className="mt-1 text-sm italic text-stone">{location.addressPlaceholder}</p>
                      )}
                    </div>
                  </li>
                </ul>
              </address>
              <div className="mt-8">
                <WhatsAppButton label="Continue via WhatsApp" block />
              </div>
            </div>
          </aside>
        </div>
      </section>

      {/* Map */}
      <section aria-labelledby="map-title" className="bg-sand py-20 md:py-28">
        <div className="container-editorial">
          <Reveal className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="eyebrow flex items-center gap-4 text-stone">
                <span aria-hidden="true" className="h-px w-10 bg-bronze" />
                Location
              </p>
              <h2 id="map-title" className="display-md mt-5 text-ink">
                {location.city}, {location.state}
              </h2>
            </div>
            <p className="text-sm text-stone">Serving Tiruchirappalli and surrounding regions</p>
          </Reveal>

          <Reveal delay={0.1} className="mt-10">
            {location.googleMapsEmbedUrl ? (
              <div className="aspect-[4/3] border hairline md:aspect-[21/9]">
                <iframe
                  title={`Map showing ${siteConfig.businessName}, ${locationLine}`}
                  src={location.googleMapsEmbedUrl}
                  className="h-full w-full border-0 grayscale-[35%]"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  allowFullScreen
                />
              </div>
            ) : (
              <div
                role="img"
                aria-label={`Map placeholder for ${locationLine}, ${location.country}`}
                className="relative flex aspect-[4/3] items-center justify-center overflow-hidden border border-ink/15 bg-sand md:aspect-[21/9]"
                style={{
                  backgroundImage:
                    'linear-gradient(rgba(36,35,33,0.07) 1px, transparent 1px), linear-gradient(90deg, rgba(36,35,33,0.07) 1px, transparent 1px)',
                  backgroundSize: '56px 56px',
                }}
              >
                <div aria-hidden="true" className="absolute inset-4 border border-bronze/40 md:inset-6" />
                <div aria-hidden="true" className="absolute left-0 right-0 top-1/2 h-px bg-ink/15" />
                <div aria-hidden="true" className="absolute bottom-0 top-0 left-1/2 w-px bg-ink/15" />
                <div className="relative bg-ivory px-8 py-7 text-center">
                  <MapPin aria-hidden="true" strokeWidth={1.5} className="mx-auto h-6 w-6 text-bronze" />
                  <p className="mt-4 font-display text-xl text-ink">
                    {location.city}, {location.state}, {location.country}
                  </p>
                  <p className="mt-2 max-w-xs text-xs leading-relaxed text-stone">
                    Map embed ready — add <code className="font-sans text-ink">googleMapsEmbedUrl</code> in siteConfig.ts
                    once the studio address is confirmed.
                  </p>
                </div>
              </div>
            )}
          </Reveal>
        </div>
      </section>
    </>
  );
}
