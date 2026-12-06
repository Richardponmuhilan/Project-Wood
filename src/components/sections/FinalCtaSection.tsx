import { Button } from '../ui/Button';
import { Reveal } from '../ui/Reveal';
import { WhatsAppButton } from '../ui/WhatsAppButton';

interface FinalCtaSectionProps {
  eyebrow?: string;
  title?: string;
  text?: string;
}

export function FinalCtaSection({
  eyebrow = 'Begin a Conversation',
  title = 'Let’s Create a Space You’ll Love Coming Home To.',
  text = 'Share your plans for a kitchen, a single room or a complete home. We’ll start with a conversation about how you live and what the space needs to do.',
}: FinalCtaSectionProps) {
  return (
    <section aria-labelledby="final-cta-title" className="section-y bg-ink text-ivory">
      <div className="container-editorial grid gap-12 lg:grid-cols-12 lg:items-end lg:gap-10">
        <Reveal className="lg:col-span-8">
          <p className="eyebrow flex items-center gap-4 text-mist">
            <span aria-hidden="true" className="h-px w-10 bg-bronze" />
            {eyebrow}
          </p>
          <h2 id="final-cta-title" className="display-lg mt-7 max-w-[18ch] text-balance text-ivory">
            {title}
          </h2>
        </Reveal>
        <Reveal delay={0.1} className="lg:col-span-4">
          <p className="text-[0.98rem] font-light leading-[1.8] text-mist">{text}</p>
          <div className="mt-8 flex flex-col gap-4">
            <Button to="/contact" variant="primary" arrow block>
              Discuss Your Project
            </Button>
            <WhatsAppButton tone="dark" block />
          </div>
        </Reveal>
      </div>
    </section>
  );
}
