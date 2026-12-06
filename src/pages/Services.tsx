import { useEffect, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { PageHeader } from '../components/ui/PageHeader';
import { EditorialImage } from '../components/ui/EditorialImage';
import { Reveal } from '../components/ui/Reveal';
import { Button } from '../components/ui/Button';
import { FinalCtaSection } from '../components/sections/FinalCtaSection';
import type { ProjectCategory } from '../data/projects';
import { services, type Service } from '../data/services';
import { useDocumentMeta } from '../hooks/useDocumentMeta';

/** Portfolio filter that best illustrates each service (if any). */
const relatedCategory: Partial<Record<string, ProjectCategory>> = {
  'modular-kitchens': 'Kitchens',
  'complete-home-interiors': 'Complete Interiors',
  'living-room-interiors': 'Living Rooms',
  'bedroom-interiors': 'Bedrooms',
  'commercial-interiors': 'Commercial Interiors',
};

const prefersReducedMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

function scrollToService(slug: string) {
  const el = document.getElementById(slug);
  if (!el) return;
  el.scrollIntoView({ behavior: prefersReducedMotion() ? 'auto' : 'smooth', block: 'start' });
}

function useActiveSection(ids: string[]) {
  const [active, setActive] = useState<string | null>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((e) => e.isIntersecting);
        if (visible.length > 0) {
          visible.sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
          setActive(visible[0].target.id);
        }
      },
      { rootMargin: '-35% 0px -55% 0px' },
    );
    ids.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, [ids]);

  return active;
}

const serviceIds = services.map((s) => s.slug);

function ServiceList({ title, items }: { title: string; items: string[] }) {
  return (
    <div>
      <h3 className="eyebrow font-sans text-stone">{title}</h3>
      <ul className="mt-4 border-t hairline">
        {items.map((item) => (
          <li key={item} className="flex gap-3 border-b hairline py-3 text-[0.93rem] leading-relaxed text-ink/85">
            <span aria-hidden="true" className="mt-[0.6rem] h-px w-3 shrink-0 bg-bronze" />
            {item}
          </li>
        ))}
      </ul>
    </div>
  );
}

function ServiceSection({ service, index }: { service: Service; index: number }) {
  const reversed = index % 2 === 1;
  const category = relatedCategory[service.slug];

  return (
    <section
      id={service.slug}
      aria-labelledby={`${service.slug}-title`}
      className={`scroll-mt-nav section-y ${reversed ? 'bg-sand' : 'bg-ivory'}`}
    >
      <div className="container-editorial grid gap-12 lg:grid-cols-12 lg:gap-10">
        <Reveal className={`lg:col-span-6 ${reversed ? 'lg:order-2 lg:col-start-7' : ''}`}>
          <div className="lg:sticky lg:top-[calc(var(--nav-height)+6rem)]">
            <EditorialImage
              imageKey={service.imageKey}
              aspect="aspect-[4/3] lg:aspect-[4/5]"
              sizes="(min-width: 1024px) 45vw, 100vw"
            />
            <p className="mt-4 text-xs text-stone">Illustrative interior reference</p>
          </div>
        </Reveal>

        <div className={`lg:col-span-5 ${reversed ? 'lg:order-1 lg:col-start-1' : 'lg:col-start-8'}`}>
          <Reveal>
            <p className="flex items-baseline gap-4">
              <span className="font-display text-[2.5rem] leading-none text-bronze">{service.number}</span>
              <span className="eyebrow text-stone">Service</span>
            </p>
            <h2 id={`${service.slug}-title`} className="display-md mt-6 text-ink">
              {service.title}
            </h2>
            <p className="mt-5 font-display text-lg italic leading-relaxed text-stone">{service.shortSummary}</p>
            <p className="mt-6 text-[0.98rem] font-light leading-[1.85] text-ink/80">{service.editorialDescription}</p>
          </Reveal>

          {service.highlight && (
            <Reveal delay={0.05} className="mt-10">
              <aside
                aria-label={service.highlight.label}
                className={`border-l-2 border-bronze px-6 py-5 ${reversed ? 'bg-ivory' : 'bg-sand'}`}
              >
                <p className="eyebrow text-[0.64rem] text-bronze-dark">Studio Capability</p>
                <p className="mt-3 font-display text-[1.35rem] leading-snug text-ink">{service.highlight.label}</p>
                <p className="mt-2 text-[0.93rem] leading-relaxed text-ink/80">{service.highlight.text}</p>
                <p className="mt-3 text-xs leading-relaxed text-stone">{service.highlight.qualifier}</p>
              </aside>
            </Reveal>
          )}

          <Reveal delay={0.05} className="mt-12 space-y-10">
            <ServiceList title="Key Design Considerations" items={service.designConsiderations} />
            <ServiceList title="Functional Benefits" items={service.functionalBenefits} />
            <div>
              <h3 className="eyebrow font-sans text-stone">Ideal Applications</h3>
              <ul className="mt-4 flex flex-wrap gap-2">
                {service.idealApplications.map((item) => (
                  <li key={item} className="border hairline px-3 py-2 text-[0.8rem] text-ink/80">
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>

          <Reveal delay={0.1} className="mt-12 flex flex-col gap-4 sm:flex-row sm:items-center sm:gap-8">
            <Button to={`/contact?projectType=${encodeURIComponent(service.enquiryType)}`} variant="dark" arrow>
              Enquire About This Service
            </Button>
            {category && (
              <Button to={`/projects?category=${encodeURIComponent(category)}`} variant="text">
                View Related Concepts
              </Button>
            )}
          </Reveal>
        </div>
      </div>
    </section>
  );
}

export default function Services() {
  useDocumentMeta({
    title: 'Interior Design Services',
    description:
      'Modular kitchens, complete home interiors, living rooms, bedrooms, wardrobes and storage, and commercial interiors — design services by Yahweh Kitchens & Interiors, Tiruchirappalli.',
    path: '/services',
  });

  const { hash } = useLocation();
  const navigate = useNavigate();
  const active = useActiveSection(serviceIds);

  // Scroll to /services#<slug> on arrival and on in-page hash changes.
  useEffect(() => {
    if (!hash) return;
    const slug = decodeURIComponent(hash.slice(1));
    const frame = window.requestAnimationFrame(() => scrollToService(slug));
    return () => window.cancelAnimationFrame(frame);
  }, [hash]);

  return (
    <>
      <PageHeader
        eyebrow="Services"
        title={
          <>
            Design &amp; Execution, <em className="italic text-bronze-dark">Room by Room.</em>
          </>
        }
        intro="From a single modular kitchen to a complete residence or a commercial floor, every service follows the same discipline: plan for daily use, design with restraint and execute with care."
        aside="Six services · Residential & Commercial"
        imageKey="servicesHeader"
        imageCaption="Illustrative interior reference"
      />

      <nav
        aria-label="Jump to a service"
        className="sticky top-[var(--nav-height)] z-30 mt-14 border-y hairline bg-ivory md:mt-20"
      >
        <div className="container-editorial">
          <ul className="no-scrollbar -mx-5 flex gap-1 overflow-x-auto px-5 md:mx-0 md:px-0 lg:justify-between">
            {services.map((service) => {
              const isActive = active === service.slug;
              return (
                <li key={service.id} className="shrink-0">
                  <a
                    href={`#${service.slug}`}
                    aria-current={isActive ? 'true' : undefined}
                    onClick={(event) => {
                      event.preventDefault();
                      navigate({ hash: service.slug }, { replace: true });
                      scrollToService(service.slug);
                    }}
                    className={`relative inline-flex min-h-[56px] items-center gap-2 px-3 text-[0.7rem] font-medium uppercase tracking-[0.16em] transition-colors duration-500 ${
                      isActive ? 'text-ink' : 'text-stone hover:text-bronze-dark'
                    }`}
                  >
                    <span className="font-display text-[0.8rem] normal-case tracking-normal text-bronze">
                      {service.number}
                    </span>
                    {service.title}
                    <span
                      aria-hidden="true"
                      className={`absolute inset-x-3 bottom-0 h-px bg-bronze transition-transform duration-500 ease-architectural ${
                        isActive ? 'scale-x-100' : 'scale-x-0'
                      }`}
                    />
                  </a>
                </li>
              );
            })}
          </ul>
        </div>
      </nav>

      {services.map((service, index) => (
        <ServiceSection key={service.id} service={service} index={index} />
      ))}

      <FinalCtaSection
        eyebrow="Not Sure Where to Start?"
        title="Tell Us About the Space. We’ll Help Shape the Brief."
        text="Many projects combine several services. A first conversation helps define the scope before any design work begins."
      />
    </>
  );
}
