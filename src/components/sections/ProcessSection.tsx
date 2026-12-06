import { processSteps } from '../../data/about';
import { Reveal } from '../ui/Reveal';
import { SectionHeader } from '../ui/SectionHeader';

interface ProcessSectionProps {
  tone?: 'ivory' | 'sand';
  title?: string;
}

export function ProcessSection({
  tone = 'ivory',
  title = 'A Clear Path from First Conversation to Handover.',
}: ProcessSectionProps) {
  return (
    <section aria-labelledby="process-title" className={`section-y ${tone === 'sand' ? 'bg-sand' : 'bg-ivory'}`}>
      <div className="container-editorial">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
          <SectionHeader id="process-title" className="lg:col-span-7" eyebrow="Proposed Studio Workflow" title={title} />
          <Reveal className="lg:col-span-4 lg:col-start-9">
            <p className="text-[0.95rem] font-light leading-[1.8] text-stone">
              An indicative five-stage workflow. Scope, sequence and timelines are confirmed individually with each
              client during consultation.
            </p>
          </Reveal>
        </div>

        <ol className="relative mt-16 grid gap-0 md:mt-20 lg:grid-cols-5 lg:gap-8">
          <span aria-hidden="true" className="absolute left-[7px] top-2 h-[calc(100%-1rem)] w-px bg-ink/15 lg:hidden" />
          {processSteps.map((step, i) => (
            <Reveal as="li" key={step.number} delay={i * 0.08} className="relative pb-12 pl-10 last:pb-0 lg:pb-0 lg:pl-0">
              <span aria-hidden="true" className="absolute left-0 top-1.5 h-[15px] w-[15px] border border-bronze bg-ivory lg:hidden" />
              <div className="hidden items-center gap-3 lg:flex" aria-hidden="true">
                <span className="h-[15px] w-[15px] shrink-0 rotate-45 border border-bronze" />
                <span className="h-px flex-1 bg-ink/15" />
              </div>
              <p className="font-display text-sm text-bronze lg:mt-8">Stage {step.number}</p>
              <h3 className="mt-3 font-display text-[1.45rem] leading-snug text-ink">{step.title}</h3>
              <p className="mt-3 text-[0.93rem] font-light leading-[1.75] text-stone">{step.description}</p>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}
