import { EditorialImage } from '../ui/EditorialImage';
import { Reveal } from '../ui/Reveal';
import { SectionHeader } from '../ui/SectionHeader';
import { Button } from '../ui/Button';

const focusAreas = [
  { title: 'Modular Kitchens', text: 'Planned around daily cooking, storage and ventilation.' },
  { title: 'Residential Interiors', text: 'Living rooms, bedrooms, wardrobes and complete homes.' },
  { title: 'Commercial Spaces', text: 'Workspaces, showrooms and reception areas.' },
];

export function BrandIntroSection() {
  return (
    <section aria-labelledby="intro-title" className="section-y bg-ivory">
      <div className="container-editorial grid gap-14 lg:grid-cols-12 lg:gap-10">
        <Reveal className="lg:col-span-5">
          <EditorialImage
            imageKey="introCourtyardDining"
            aspect="aspect-[4/5]"
            sizes="(min-width: 1024px) 40vw, 100vw"
          />
          <p className="mt-4 text-xs text-stone">Illustrative interior reference</p>
        </Reveal>

        <div className="lg:col-span-6 lg:col-start-7 lg:self-center">
          <SectionHeader
            id="intro-title"
            eyebrow="The Studio"
            title={
              <>
                Thoughtful Design. <em className="italic text-bronze-dark">Beautifully</em> Executed.
              </>
            }
            description={
              <>
                <p>
                  Yahweh Kitchens &amp; Interiors is a modular kitchen and interior design studio based in
                  Tiruchirappalli. We design homes and workplaces that are calm to look at and easy to live with —
                  spaces where planning, proportion and material choices work together.
                </p>
                <p className="mt-5">
                  Every project begins with how a space is actually used. From there, we shape layouts, select
                  materials with discipline and attend to the details of execution, so the finished interior feels
                  considered from the first glance to everyday use.
                </p>
              </>
            }
          />

          <Reveal delay={0.1}>
            <ul className="mt-12 border-t hairline">
              {focusAreas.map((area) => (
                <li
                  key={area.title}
                  className="grid gap-1 border-b hairline py-5 sm:grid-cols-[13rem_1fr] sm:items-baseline sm:gap-6"
                >
                  <span className="font-display text-xl text-ink">{area.title}</span>
                  <span className="text-[0.95rem] font-light text-stone">{area.text}</span>
                </li>
              ))}
            </ul>
            <Button to="/about" variant="text" arrow className="mt-8">
              About the Studio
            </Button>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
