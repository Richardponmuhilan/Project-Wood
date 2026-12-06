import { useCallback, useEffect, useMemo, useRef } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { PageHeader } from '../components/ui/PageHeader';
import { ProjectCard } from '../components/portfolio/ProjectCard';
import { ProjectFilterBar } from '../components/portfolio/ProjectFilterBar';
import { ProjectDetailModal } from '../components/portfolio/ProjectDetailModal';
import { FinalCtaSection } from '../components/sections/FinalCtaSection';
import {
  getProjectById,
  projectCategories,
  projects,
  type Project,
  type ProjectFilter,
} from '../data/projects';
import { useDocumentMeta } from '../hooks/useDocumentMeta';

const filters: readonly ProjectFilter[] = ['All', ...projectCategories];

const isFilter = (value: string | null): value is ProjectFilter =>
  value !== null && (filters as readonly string[]).includes(value);

/** Alternating 7/5 and 5/7 editorial rows on desktop; balanced 2-up on tablet; 1-up on mobile. */
function gridSlot(index: number) {
  const row = Math.floor(index / 2);
  const first = index % 2 === 0;
  const wide = row % 2 === 0 ? first : !first;
  return {
    col: wide ? 'lg:col-span-7' : 'lg:col-span-5',
    offset: !first ? 'lg:mt-24' : '',
    aspect: wide ? 'aspect-[4/3] md:aspect-[4/5] lg:aspect-[4/3]' : 'aspect-[4/3] md:aspect-[4/5]',
    sizes: wide ? '(min-width: 1024px) 58vw, (min-width: 768px) 50vw, 100vw' : '(min-width: 1024px) 42vw, (min-width: 768px) 50vw, 100vw',
  };
}

export default function Projects() {
  useDocumentMeta({
    title: 'Projects & Design Concepts',
    description:
      'A curated gallery of illustrative kitchen, living room, bedroom, complete home and commercial interior design concepts by Yahweh Kitchens & Interiors, Tiruchirappalli.',
    path: '/projects',
  });

  const [searchParams, setSearchParams] = useSearchParams();
  const categoryParam = searchParams.get('category');
  const active: ProjectFilter = isFilter(categoryParam) ? categoryParam : 'All';
  const conceptId = searchParams.get('concept');
  const openProject = conceptId ? getProjectById(conceptId) : undefined;
  const navigate = useNavigate();
  /** True when the open concept was pushed onto history from this page, so closing can step back. */
  const pushedRef = useRef(false);

  useEffect(() => {
    if (!conceptId) pushedRef.current = false;
  }, [conceptId]);

  const counts = useMemo(() => {
    const result = { All: projects.length } as Record<ProjectFilter, number>;
    projectCategories.forEach((c) => {
      result[c] = projects.filter((p) => p.category === c).length;
    });
    return result;
  }, []);

  const visible = useMemo(
    () => (active === 'All' ? projects : projects.filter((p) => p.category === active)),
    [active],
  );

  const setFilter = (filter: ProjectFilter) => {
    setSearchParams(
      (prev) => {
        const next = new URLSearchParams(prev);
        if (filter === 'All') next.delete('category');
        else next.set('category', filter);
        return next;
      },
      { replace: true, preventScrollReset: true },
    );
  };

  const openConcept = (project: Project) => {
    pushedRef.current = true;
    setSearchParams(
      (prev) => {
        const next = new URLSearchParams(prev);
        next.set('concept', project.id);
        return next;
      },
      { preventScrollReset: true },
    );
  };

  const closeConcept = useCallback(() => {
    if (pushedRef.current) {
      pushedRef.current = false;
      navigate(-1);
      return;
    }
    setSearchParams(
      (prev) => {
        const next = new URLSearchParams(prev);
        next.delete('concept');
        return next;
      },
      { replace: true, preventScrollReset: true },
    );
  }, [navigate, setSearchParams]);

  return (
    <>
      <PageHeader
        eyebrow="Portfolio"
        title={
          <>
            A Curated Gallery of <em className="italic text-bronze-dark">Design Concepts.</em>
          </>
        }
        intro="Kitchens, living spaces, bedrooms, complete homes and commercial interiors — presented as illustrative concepts that express the studio’s spatial and material direction."
        aside={`${projects.length} illustrative concepts · 5 categories`}
      />

      <section aria-labelledby="gallery-title" className="bg-ivory pb-20 md:pb-28 lg:pb-36">
        <div className="container-editorial">
          <aside
            aria-label="About this gallery"
            className="mb-12 grid gap-3 border-l-2 border-bronze bg-sand px-6 py-5 md:mb-16 md:grid-cols-[12rem_1fr] md:gap-8 md:px-8"
          >
            <p className="eyebrow text-[0.64rem] text-bronze-dark">Transparency Note</p>
            <p className="text-[0.9rem] leading-relaxed text-ink/80">
              Every entry in this gallery is an <strong className="font-semibold">illustrative design concept</strong>{' '}
              using reference photography. They represent the kind of spaces the studio designs and are not presented
              as completed Yahweh Kitchens &amp; Interiors projects. Studio photography can replace them as projects
              are documented.
            </p>
          </aside>

          <h2 id="gallery-title" className="sr-only">
            Concept gallery
          </h2>

          <ProjectFilterBar
            filters={filters}
            active={active}
            counts={counts}
            visibleCount={visible.length}
            total={projects.length}
            onChange={setFilter}
          />

          <motion.div layout className="mt-14 grid gap-x-8 gap-y-16 md:mt-16 md:grid-cols-2 lg:grid-cols-12 lg:gap-x-10 lg:gap-y-20">
            <AnimatePresence mode="popLayout" initial={false}>
              {visible.map((project, index) => {
                const slot = gridSlot(index);
                return (
                  <motion.div
                    key={project.id}
                    layout
                    className={`${slot.col} ${slot.offset}`}
                    initial={{ opacity: 0, y: 18 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, transition: { duration: 0.25 } }}
                    transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
                  >
                    <ProjectCard project={project} aspect={slot.aspect} sizes={slot.sizes} onOpen={openConcept} />
                  </motion.div>
                );
              })}
            </AnimatePresence>
          </motion.div>
        </div>
      </section>

      <FinalCtaSection
        eyebrow="Your Space, Next"
        title="Seen a Direction You Like? Let’s Adapt It to Your Home."
        text="Every concept is a starting point. Share your floor plan, site photographs or a few references, and we’ll begin from there."
      />

      <AnimatePresence>
        {openProject && <ProjectDetailModal key={openProject.id} project={openProject} onClose={closeConcept} />}
      </AnimatePresence>
    </>
  );
}
