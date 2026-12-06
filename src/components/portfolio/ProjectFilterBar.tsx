import { motion } from 'framer-motion';
import type { ProjectFilter } from '../../data/projects';

interface ProjectFilterBarProps {
  filters: readonly ProjectFilter[];
  active: ProjectFilter;
  counts: Record<ProjectFilter, number>;
  visibleCount: number;
  total: number;
  onChange: (filter: ProjectFilter) => void;
}

const pad = (n: number) => String(n).padStart(2, '0');

export function ProjectFilterBar({ filters, active, counts, visibleCount, total, onChange }: ProjectFilterBarProps) {
  return (
    <div className="flex flex-col gap-5 border-y hairline py-4 lg:flex-row lg:items-center lg:justify-between">
      <div
        role="group"
        aria-label="Filter concepts by category"
        className="no-scrollbar -mx-5 flex gap-1 overflow-x-auto px-5 md:mx-0 md:flex-wrap md:px-0"
      >
        {filters.map((filter) => {
          const isActive = filter === active;
          return (
            <button
              key={filter}
              type="button"
              aria-pressed={isActive}
              onClick={() => onChange(filter)}
              className={`relative inline-flex min-h-[44px] shrink-0 items-center gap-2 px-3 text-[0.72rem] font-medium uppercase tracking-[0.16em] transition-colors duration-500 ${
                isActive ? 'text-ink' : 'text-stone hover:text-bronze-dark'
              }`}
            >
              {filter}
              <sup className={`text-[0.6rem] tracking-normal ${isActive ? 'text-bronze' : 'text-stone/70'}`}>
                {pad(counts[filter])}
              </sup>
              {isActive && (
                <motion.span
                  layoutId="project-filter-rule"
                  aria-hidden="true"
                  className="absolute inset-x-3 bottom-1.5 h-px bg-bronze"
                  transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                />
              )}
            </button>
          );
        })}
      </div>
      <p aria-live="polite" className="eyebrow shrink-0 text-[0.64rem] text-stone">
        Showing <span className="text-ink">{pad(visibleCount)}</span> of {pad(total)} concepts
      </p>
    </div>
  );
}
