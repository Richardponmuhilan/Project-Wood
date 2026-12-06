import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import type { Project } from '../../data/projects';
import { ConceptBadge } from '../ui/ConceptBadge';
import { EditorialImage } from '../ui/EditorialImage';

interface ProjectCardProps {
  project: Project;
  /** Aspect-ratio class(es) for the image frame. */
  aspect?: string;
  sizes?: string;
  /** Opens the detail view in place (Projects page). */
  onOpen?: (project: Project) => void;
  /** Navigates instead (Home page) — e.g. "/projects?concept=<id>". */
  to?: string;
  headingLevel?: 'h2' | 'h3';
}

export function ProjectCard({
  project,
  aspect = 'aspect-[4/5]',
  sizes = '(min-width: 1024px) 50vw, (min-width: 768px) 50vw, 100vw',
  onOpen,
  to,
  headingLevel: Heading = 'h3',
}: ProjectCardProps) {
  const inner = (
    <>
      <div className="relative">
        <EditorialImage imageKey={project.coverImageKey} aspect={aspect} sizes={sizes} zoomOnHover />
        {project.isIllustrative && <ConceptBadge variant="overlay" className="absolute left-4 top-4" />}
        <span
          aria-hidden="true"
          className="absolute bottom-0 right-0 inline-flex translate-y-2 items-center gap-2 bg-ink px-4 py-3 text-[0.64rem] font-semibold uppercase tracking-[0.2em] text-ivory opacity-0 transition-all duration-500 ease-architectural group-hover:translate-y-0 group-hover:opacity-100 group-focus-visible:translate-y-0 group-focus-visible:opacity-100"
        >
          View Concept Details
          <ArrowUpRight strokeWidth={1.5} className="h-3.5 w-3.5" />
        </span>
      </div>
      <div className="mt-5 flex items-start justify-between gap-6">
        <div>
          <p className="eyebrow text-[0.64rem] text-stone">
            {project.category} <span className="mx-2 text-bronze">/</span> Concept {project.conceptNumber}
          </p>
          <Heading className="mt-3 font-display text-[1.4rem] leading-snug tracking-display text-ink transition-colors duration-500 group-hover:text-bronze-dark md:text-[1.6rem]">
            {project.title}
          </Heading>
          <p className="mt-2 text-sm font-light text-stone">{project.locationPlaceholder}</p>
        </div>
      </div>
    </>
  );

  const shared = 'group block w-full text-left focus-visible:outline-offset-[6px]';

  return (
    <article>
      {to ? (
        <Link to={to} className={shared}>
          {inner}
        </Link>
      ) : (
        <button
          type="button"
          onClick={() => onOpen?.(project)}
          className={shared}
          aria-haspopup="dialog"
        >
          {inner}
        </button>
      )}
    </article>
  );
}
