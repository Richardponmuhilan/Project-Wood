import { featuredProjects } from '../../data/projects';
import { ProjectCard } from '../portfolio/ProjectCard';
import { Button } from '../ui/Button';
import { Reveal } from '../ui/Reveal';
import { SectionHeader } from '../ui/SectionHeader';

const layout = [
  { col: 'lg:col-span-7', aspect: 'aspect-[4/3]' },
  { col: 'lg:col-span-5 lg:mt-40', aspect: 'aspect-[4/5]' },
  { col: 'lg:col-span-5', aspect: 'aspect-[4/5]' },
  { col: 'lg:col-span-7 lg:mt-40', aspect: 'aspect-[4/3]' },
  { col: 'md:col-span-2 lg:col-span-12', aspect: 'aspect-[4/3] md:aspect-[21/9]' },
];

export function FeaturedProjectsSection() {
  return (
    <section aria-labelledby="featured-title" className="section-y bg-ivory">
      <div className="container-editorial">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
          <SectionHeader
            id="featured-title"
            className="lg:col-span-7"
            eyebrow="Selected Concepts"
            title="A Portfolio of Spatial Ideas."
          />
          <Reveal className="lg:col-span-4 lg:col-start-9">
            <p className="text-[0.95rem] font-light leading-[1.8] text-stone">
              The concepts below are illustrative design directions that express the studio’s aesthetic — they are not
              presented as completed projects.
            </p>
            <Button to="/projects" variant="text" arrow className="mt-4">
              View Full Portfolio
            </Button>
          </Reveal>
        </div>

        <div className="mt-16 grid gap-x-8 gap-y-16 md:mt-20 md:grid-cols-2 lg:grid-cols-12 lg:gap-x-10 lg:gap-y-20">
          {featuredProjects.map((project, i) => {
            const slot = layout[i % layout.length];
            return (
              <Reveal key={project.id} className={slot.col} delay={(i % 2) * 0.08}>
                <ProjectCard
                  project={project}
                  to={`/projects?concept=${project.id}`}
                  aspect={slot.aspect}
                  sizes={i === 4 ? '100vw' : '(min-width: 1024px) 55vw, (min-width: 768px) 50vw, 100vw'}
                />
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
