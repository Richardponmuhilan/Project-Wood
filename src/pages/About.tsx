import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { PageHeader } from '../components/ui/PageHeader';
import { SectionHeader } from '../components/ui/SectionHeader';
import { EditorialImage } from '../components/ui/EditorialImage';
import { Reveal } from '../components/ui/Reveal';
import { ProcessSection } from '../components/sections/ProcessSection';
import { FinalCtaSection } from '../components/sections/FinalCtaSection';
import { philosophyPillars, planningPrinciples } from '../data/about';
import { services } from '../data/services';
import { useDocumentMeta } from '../hooks/useDocumentMeta';

const contrasts = [
  {
    imageKey: 'aboutFunctional' as const,
    label: 'Function',
    title: 'Built for Daily Life',
    text: 'Counters at the right height, drawers that hold heavy vessels, finishes that tolerate heat and humidity, and storage placed exactly where it is needed. Function is designed first, so it never has to be compromised later.',
  },
  {
    imageKey: 'aboutAesthetic' as const,
    label: 'Aesthetic',
    title: 'Composed for Calm',
    text: 'Restrained palettes, natural textures, balanced proportions and layered light give each room a quiet sense of order. Beauty comes from coherence and detail rather than decoration.',
  },
];

export default function About() {
  useDocumentMeta({
    title: 'About the Studio',
    description:
      'Yahweh Kitchens & Interiors is a residential and commercial interior design and modular kitchen studio in Tiruchirappalli, Tamil Nadu. Learn about our design philosophy and approach.',
    path: '/about',
  });

  return (
    <>
      <PageHeader
        eyebrow="About the Studio"
        title={
          <>
            About Yahweh Kitchens <em className="italic text-bronze-dark">&amp;</em> Interiors
          </>
        }
        intro="A modular kitchen and interior design studio in Tiruchirappalli, creating residential and commercial spaces that balance everyday function with lasting, quiet beauty."
        imageKey="aboutScreen"
        imageCaption="Illustrative architectural reference"
      />

      {/* Studio overview */}
      <section aria-labelledby="overview-title" className="section-y bg-ivory">
        <div className="container-editorial grid gap-14 lg:grid-cols-12 lg:gap-10">
          <SectionHeader
            id="overview-title"
            className="lg:col-span-5"
            eyebrow="Studio Overview"
            size="md"
            title="A Design Studio for Kitchens, Homes and Workspaces."
          />
          <Reveal className="lg:col-span-6 lg:col-start-7">
            <div className="body-lg space-y-6 text-ink/80">
              <p>
                Yahweh Kitchens &amp; Interiors works across modular kitchens, complete home interiors and commercial
                spaces. Our focus is the full arc of an interior — from understanding how a family or business uses a
                space, through planning and design, to coordinated execution on site.
              </p>
              <p>
                We believe a good interior is measured less by how it photographs and more by how it feels to use every
                day: whether the kitchen flows, whether storage is where it should be, whether rooms are comfortable
                through Tamil Nadu’s warm afternoons and pleasant in the evening.
              </p>
            </div>
            <h3 className="eyebrow mt-12 font-sans text-stone">What We Design</h3>
            <ul className="mt-5 grid border-t hairline sm:grid-cols-2 sm:gap-x-8">
              {services.map((service) => (
                <li key={service.id} className="border-b hairline">
                  <Link
                    to={`/services#${service.slug}`}
                    className="group flex min-h-[56px] items-center justify-between gap-4 py-3 text-ink transition-colors hover:text-bronze-dark"
                  >
                    <span className="flex items-baseline gap-4">
                      <span className="font-display text-sm text-bronze">{service.number}</span>
                      <span className="font-display text-lg">{service.title}</span>
                    </span>
                    <ArrowRight
                      aria-hidden="true"
                      strokeWidth={1.5}
                      className="h-4 w-4 shrink-0 transition-transform duration-500 group-hover:translate-x-1"
                    />
                  </Link>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </section>

      {/* Design philosophy */}
      <section aria-labelledby="philosophy-title" className="section-y bg-ink text-ivory">
        <div className="container-editorial">
          <SectionHeader
            id="philosophy-title"
            tone="dark"
            eyebrow="Design Philosophy"
            title="Three Ideas We Return to in Every Room."
          />
          <ol className="mt-16 grid border-t hairline-dark md:mt-20 lg:grid-cols-3">
            {philosophyPillars.map((pillar, i) => (
              <Reveal
                as="li"
                key={pillar.title}
                delay={i * 0.08}
                className={`border-b hairline-dark py-10 lg:border-b-0 lg:py-12 ${
                  i > 0 ? 'lg:border-l lg:pl-10' : ''
                } ${i < 2 ? 'lg:pr-10' : ''}`}
              >
                <span className="font-display text-2xl italic text-bronze">{pillar.number}</span>
                <h3 className="mt-6 font-display text-[1.75rem] leading-snug text-ivory">{pillar.title}</h3>
                <p className="mt-4 text-[0.97rem] font-light leading-[1.85] text-mist">{pillar.description}</p>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      {/* Approach to interior planning */}
      <section aria-labelledby="approach-title" className="section-y bg-ivory">
        <div className="container-editorial grid gap-14 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-5">
            <SectionHeader
              id="approach-title"
              eyebrow="Approach to Interior Planning"
              size="md"
              title="How a Space Is Read Before It Is Designed."
              description="Before materials or colours are discussed, each space is evaluated against four questions of planning."
            />
            <Reveal className="mt-12">
              <EditorialImage imageKey="aboutCeiling" aspect="aspect-[4/5]" sizes="(min-width: 1024px) 40vw, 100vw" />
              <p className="mt-4 text-xs text-stone">Illustrative interior reference</p>
            </Reveal>
          </div>
          <ol className="grid content-start gap-x-10 border-t hairline sm:grid-cols-2 lg:col-span-6 lg:col-start-7 lg:mt-24">
            {planningPrinciples.map((item, i) => (
              <Reveal as="li" key={item.number} delay={(i % 2) * 0.08} className="border-b hairline py-10">
                <span className="font-display text-sm text-bronze">{item.number}</span>
                <h3 className="mt-4 font-display text-[1.45rem] leading-snug text-ink">{item.title}</h3>
                <p className="mt-4 text-[0.95rem] font-light leading-[1.8] text-stone">{item.description}</p>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      {/* Functional & aesthetic */}
      <section aria-labelledby="balance-title" className="section-y bg-sand">
        <div className="container-editorial">
          <SectionHeader
            id="balance-title"
            align="center"
            eyebrow="Functional & Aesthetic"
            title="Spaces That Work Hard and Look Effortless."
            description="Durability and beauty are not competing goals. Each is designed into the other from the very first drawing."
          />
          <div className="mt-16 grid gap-14 md:mt-20 md:grid-cols-2 md:gap-8 lg:gap-12">
            {contrasts.map((item, i) => (
              <Reveal as="article" key={item.title} delay={i * 0.1} className={i === 1 ? 'md:mt-24' : ''}>
                <EditorialImage
                  imageKey={item.imageKey}
                  aspect="aspect-[4/5]"
                  sizes="(min-width: 768px) 50vw, 100vw"
                />
                <p className="eyebrow mt-8 text-bronze-dark">{item.label}</p>
                <h3 className="mt-3 font-display text-[1.9rem] leading-snug text-ink">{item.title}</h3>
                <p className="mt-4 max-w-md text-[0.98rem] font-light leading-[1.8] text-stone">{item.text}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <ProcessSection title="Our Proposed Design & Execution Process." />
      <FinalCtaSection title="Have a Space in Mind? Let’s Talk It Through." />
    </>
  );
}
