import { useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Maximize2, X } from 'lucide-react';
import { categoryToProjectType, type Project } from '../../data/projects';
import { useFocusTrap } from '../../hooks/useFocusTrap';
import { Button } from '../ui/Button';
import { ConceptBadge } from '../ui/ConceptBadge';
import { EditorialImage } from '../ui/EditorialImage';
import { ImageLightbox } from './ImageLightbox';

const swatchTones: Array<[RegExp, string]> = [
  [/walnut/i, '#5C4130'],
  [/teak/i, '#8A5A32'],
  [/smoked/i, '#7A5C42'],
  [/oak/i, '#C4A07A'],
  [/pine/i, '#B48A5E'],
  [/brass|bronze/i, '#B08D57'],
  [/slate|charcoal/i, '#3B3A37'],
  [/black|steel|blackened/i, '#2A2928'],
  [/terracotta|rust/i, '#A0522D'],
  [/ochre/i, '#C4963F'],
  [/sage/i, '#9DA68D'],
  [/glass|glazing/i, '#C9D2CF'],
  [/concrete|micro|plaster|lime/i, '#BEB7AD'],
  [/stone|travertine|limestone|tile/i, '#D5C9B5'],
  [/linen|cotton|bouclé|fabric/i, '#E4DCCD'],
  [/quartz|white|ivory|lacquer|laminate/i, '#EEEAE3'],
];

const toneFor = (material: string) => swatchTones.find(([re]) => re.test(material))?.[1] ?? '#D8CFC2';

interface ProjectDetailModalProps {
  project: Project;
  onClose: () => void;
}

export function ProjectDetailModal({ project, onClose }: ProjectDetailModalProps) {
  const panelRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const lightboxOpen = lightboxIndex !== null;

  useFocusTrap(panelRef, { active: !lightboxOpen, onEscape: onClose, initialFocusRef: closeRef });

  const titleId = `concept-title-${project.id}`;
  const contactHref = `/contact?projectType=${encodeURIComponent(
    categoryToProjectType[project.category],
  )}&concept=${encodeURIComponent(project.id)}`;

  return (
    <>
      <motion.div
        className="fixed inset-0 z-[70] bg-ink/60"
        aria-hidden="true"
        onClick={onClose}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.4 }}
      />
      <motion.div
        ref={panelRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        tabIndex={-1}
        className="fixed inset-y-0 right-0 z-[71] flex w-full max-w-[920px] flex-col overflow-y-auto bg-ivory focus:outline-none"
        initial={{ x: '100%' }}
        animate={{ x: 0 }}
        exit={{ x: '100%' }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      >
        <div className="sticky top-0 z-10 flex h-[72px] shrink-0 items-center justify-between border-b hairline bg-ivory px-5 md:px-10">
          <p className="eyebrow text-[0.64rem] text-stone">
            {project.category} <span className="mx-2 text-bronze">/</span> Concept {project.conceptNumber}
          </p>
          <button
            ref={closeRef}
            type="button"
            onClick={onClose}
            aria-label="Close concept details"
            className="-mr-2 flex h-11 w-11 items-center justify-center text-ink transition-colors hover:text-bronze-dark"
          >
            <X aria-hidden="true" strokeWidth={1.5} className="h-6 w-6" />
          </button>
        </div>

        <div className="px-5 pb-16 pt-10 md:px-10 md:pt-12">
          <ConceptBadge label={project.conceptLabel} />
          <h2 id={titleId} className="display-md mt-6 max-w-2xl text-ink">
            {project.title}
          </h2>
          <p className="mt-4 font-display text-lg italic text-stone">{project.spatialTheme}</p>

          <button
            type="button"
            onClick={() => setLightboxIndex(0)}
            className="group relative mt-10 block w-full"
            aria-label="Open image 1 in full-screen viewer"
          >
            <EditorialImage
              imageKey={project.galleryImageKeys[0]}
              aspect="aspect-[16/10]"
              sizes="(min-width: 920px) 840px, 100vw"
              zoomOnHover
            />
            <span className="absolute bottom-4 right-4 flex h-10 w-10 items-center justify-center bg-ivory text-ink">
              <Maximize2 aria-hidden="true" strokeWidth={1.5} className="h-4 w-4" />
            </span>
          </button>

          <ul className="mt-3 grid grid-cols-3 gap-3" aria-label="Concept gallery">
            {project.galleryImageKeys.map((key, i) => (
              <li key={key}>
                <button
                  type="button"
                  onClick={() => setLightboxIndex(i)}
                  className="group block w-full"
                  aria-label={`Open image ${i + 1} of ${project.galleryImageKeys.length} in full-screen viewer`}
                >
                  <EditorialImage imageKey={key} variant="gallery" aspect="aspect-[3/2]" sizes="280px" zoomOnHover />
                </button>
              </li>
            ))}
          </ul>

          <div className="mt-14 grid gap-12 md:grid-cols-12 md:gap-10">
            <div className="md:col-span-7">
              <h3 className="eyebrow font-sans text-stone">Concept Narrative</h3>
              <p className="body-lg mt-5 text-ink/85">{project.summary}</p>

              <h3 className="eyebrow mt-12 font-sans text-stone">Spatial Design Notes</h3>
              <ol className="mt-5 border-t hairline">
                {project.designNotes.map((note, i) => (
                  <li key={note} className="flex gap-5 border-b hairline py-4 text-[0.95rem] leading-relaxed text-ink/85">
                    <span className="font-display text-sm text-bronze">{String(i + 1).padStart(2, '0')}</span>
                    {note}
                  </li>
                ))}
              </ol>
            </div>

            <div className="md:col-span-5">
              <h3 className="eyebrow font-sans text-stone">Material Palette</h3>
              <ul className="mt-5 space-y-3">
                {project.materialPalette.map((material) => (
                  <li key={material} className="flex items-center gap-4 border hairline px-3 py-2.5 text-sm text-ink">
                    <span
                      aria-hidden="true"
                      className="h-7 w-7 shrink-0 border border-ink/10"
                      style={{ backgroundColor: toneFor(material) }}
                    />
                    {material}
                  </li>
                ))}
              </ul>

              <div className="mt-10 bg-sand p-6">
                <p className="text-[0.85rem] leading-relaxed text-stone">
                  This entry is an illustrative design concept presented to show spatial and material direction. It is
                  not a completed Yahweh Kitchens &amp; Interiors project, and imagery is for reference only.
                </p>
                <Button to={contactHref} variant="dark" arrow block className="mt-6">
                  Discuss a Similar Space
                </Button>
              </div>
            </div>
          </div>
        </div>
      </motion.div>

      <AnimatePresence>
        {lightboxOpen && (
          <ImageLightbox
            images={project.galleryImageKeys}
            index={lightboxIndex}
            title={project.title}
            onIndexChange={setLightboxIndex}
            onClose={() => setLightboxIndex(null)}
          />
        )}
      </AnimatePresence>
    </>
  );
}
