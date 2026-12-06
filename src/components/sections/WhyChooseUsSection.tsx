import { studioPrinciples } from '../../data/about';
import { Reveal } from '../ui/Reveal';
import { SectionHeader } from '../ui/SectionHeader';

export function WhyChooseUsSection() {
  return (
    <section aria-labelledby="principles-title" className="section-y bg-sand">
      <div className="container-editorial grid gap-14 lg:grid-cols-12 lg:gap-10">
        <div className="lg:col-span-4">
          <div className="lg:sticky lg:top-[calc(var(--nav-height)+3rem)]">
            <SectionHeader
              id="principles-title"
              eyebrow="How We Work"
              size="md"
              title="Five Principles Behind Every Space."
              description="Rather than promises, a set of working disciplines that guide how each project is planned and delivered."
            />
          </div>
        </div>

        <ol className="border-t hairline lg:col-span-7 lg:col-start-6">
          {studioPrinciples.map((item, i) => (
            <Reveal
              as="li"
              key={item.number}
              delay={i * 0.04}
              className="grid gap-4 border-b hairline py-9 sm:grid-cols-[5rem_1fr] md:py-11"
            >
              <span className="font-display text-[2rem] leading-none text-bronze">{item.number}</span>
              <div>
                <h3 className="font-display text-[1.5rem] leading-snug text-ink md:text-[1.75rem]">{item.title}</h3>
                <p className="mt-3 max-w-xl text-[0.98rem] font-light leading-[1.8] text-stone">{item.description}</p>
              </div>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}
