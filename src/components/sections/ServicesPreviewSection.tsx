import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { services } from '../../data/services';
import { EditorialImage } from '../ui/EditorialImage';
import { Reveal } from '../ui/Reveal';
import { SectionHeader } from '../ui/SectionHeader';
import { Button } from '../ui/Button';

export function ServicesPreviewSection() {
  return (
    <section aria-labelledby="services-preview-title" className="section-y bg-sand">
      <div className="container-editorial">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
          <SectionHeader
            id="services-preview-title"
            className="lg:col-span-7"
            eyebrow="Services"
            title="Interiors Shaped Room by Room, Planned as a Whole."
          />
          <Reveal className="lg:col-span-4 lg:col-start-9">
            <p className="text-[0.98rem] font-light leading-[1.8] text-stone">
              Six disciplines, one approach: understand how the space is used, then design every surface, storage unit
              and light source to support it.
            </p>
            <Button to="/services" variant="text" arrow className="mt-4">
              All Services
            </Button>
          </Reveal>
        </div>

        <ul className="mt-16 grid gap-x-8 gap-y-16 md:mt-20 md:grid-cols-2 lg:grid-cols-3 lg:gap-x-10 lg:gap-y-20">
          {services.map((service, i) => (
            <Reveal as="li" key={service.id} delay={(i % 3) * 0.08} className={i % 3 === 1 ? 'lg:mt-24' : ''}>
              <article className="group">
                <Link to={`/services#${service.slug}`} className="block" tabIndex={-1} aria-hidden="true">
                  <EditorialImage
                    imageKey={service.imageKey}
                    variant="gallery"
                    aspect="aspect-[4/5]"
                    sizes="(min-width: 1024px) 30vw, (min-width: 768px) 50vw, 100vw"
                    zoomOnHover
                  />
                </Link>
                <div className="mt-6 flex items-baseline gap-5 border-t hairline pt-5">
                  <span className="font-display text-sm text-bronze">{service.number}</span>
                  <div className="min-w-0">
                    <h3 className="font-display text-[1.55rem] leading-tight text-ink">{service.title}</h3>
                    <p className="mt-3 line-clamp-2 text-[0.95rem] font-light leading-relaxed text-stone">
                      {service.shortSummary}
                    </p>
                    <Link
                      to={`/services#${service.slug}`}
                      className="mt-4 inline-flex min-h-[44px] items-center gap-2 text-[0.7rem] font-semibold uppercase tracking-[0.2em] text-ink transition-colors duration-500 hover:text-bronze-dark"
                    >
                      Explore Service
                      <ArrowRight
                        aria-hidden="true"
                        strokeWidth={1.5}
                        className="h-4 w-4 transition-transform duration-500 group-hover:translate-x-1"
                      />
                      <span className="sr-only">: {service.title}</span>
                    </Link>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
