import { useEffect, useRef } from 'react';
import { ArrowLeft, ArrowRight, X } from 'lucide-react';
import { PORTFOLIO_CONTENT, type CaseStudy } from '../content/portfolio';

interface CaseStudyModalProps {
  project: CaseStudy | null;
  onClose: () => void;
  onSelectProject: (project: CaseStudy) => void;
}

export function CaseStudyModal({
  project,
  onClose,
  onSelectProject,
}: CaseStudyModalProps) {
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!project) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    closeButtonRef.current?.focus();

    const items = PORTFOLIO_CONTENT.work.items;
    const currentIndex = items.findIndex((p) => p.id === project.id);

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      } else if (event.key === 'ArrowRight' && currentIndex !== -1) {
        onSelectProject(items[(currentIndex + 1) % items.length]);
      } else if (event.key === 'ArrowLeft' && currentIndex !== -1) {
        onSelectProject(items[(currentIndex - 1 + items.length) % items.length]);
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [project, onClose, onSelectProject]);

  if (!project) return null;

  const items = PORTFOLIO_CONTENT.work.items;
  const currentIndex = items.findIndex((p) => p.id === project.id);
  const prevProject = items[(currentIndex - 1 + items.length) % items.length];
  const nextProject = items[(currentIndex + 1) % items.length];

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="case-study-modal-title"
      className="fixed inset-0 z-[80] flex items-center justify-center bg-black/72 p-3 backdrop-blur-xl sm:p-6"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="liquid-glass-strong relative flex max-h-[92vh] w-full max-w-[960px] flex-col overflow-y-auto rounded-[32px] p-6 sm:p-9">
        {/* Top bar */}
        <div className="flex items-center justify-between gap-4 border-b border-white/12 pb-5">
          <span className="liquid-glass-pill inline-flex items-center rounded-full px-3.5 py-1 text-[11px] font-semibold tabular-nums text-white/80">
            {project.index} · {project.client} · {project.year}
          </span>
          <button
            ref={closeButtonRef}
            type="button"
            onClick={onClose}
            data-cursor="CLOSE"
            aria-label="Close case study"
            className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-white/10 text-white transition-colors hover:bg-white hover:text-[#050506]"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        {/* Focused body */}
        <div className="mt-7 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-7">
            <h2
              id="case-study-modal-title"
              className="balance-text font-display text-3xl font-black leading-[1.02] tracking-[-0.035em] text-white sm:text-4xl"
            >
              {project.title}
            </h2>
            <p className="mt-4 text-[15px] leading-[1.68] text-white/70">
              {project.summary}
            </p>
          </div>

          <div className="lg:col-span-5">
            <div className="aspect-[4/3] w-full overflow-hidden rounded-[22px] bg-[#0B0B0D]">
              <img
                src={project.image}
                alt={project.imageAlt}
                referrerPolicy="no-referrer"
                className="h-full w-full object-cover grayscale contrast-[1.1]"
              />
            </div>
          </div>
        </div>

        {/* Outcomes glass trio */}
        <div className="mt-8 grid grid-cols-1 gap-3 sm:grid-cols-3">
          {project.outcomes.map((outcome) => (
            <div
              key={outcome.label}
              className="liquid-glass rounded-[22px] px-5 py-4"
            >
              <p className="font-display text-3xl font-black tracking-[-0.035em] text-white tabular-nums">
                {outcome.metric}
              </p>
              <p className="mt-1 text-[12px] text-white/60">{outcome.label}</p>
            </div>
          ))}
        </div>

        {/* Concise execution steps */}
        <ol className="mt-8 divide-y divide-white/10 border-t border-white/10">
          {project.approach.map((step, i) => (
            <li key={step} className="flex gap-4 py-4 text-[14px] leading-[1.6] text-white/78">
              <span className="font-display text-xs font-bold tabular-nums text-white/45 pt-0.5">
                0{i + 1}
              </span>
              <span>{step}</span>
            </li>
          ))}
        </ol>

        {/* Stepper */}
        <div className="mt-6 flex items-center justify-between gap-4 border-t border-white/12 pt-5">
          <button
            type="button"
            onClick={() => onSelectProject(prevProject)}
            className="liquid-glass-pill inline-flex h-10 items-center gap-2 rounded-full px-5 text-[12px] font-semibold text-white hover:bg-white/16 transition-colors"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Prev</span>
          </button>

          <button
            type="button"
            onClick={() => onSelectProject(nextProject)}
            className="liquid-glass-white inline-flex h-10 items-center gap-2 rounded-full px-5 text-[12px] font-bold transition-transform hover:scale-[1.03]"
          >
            <span>Next</span>
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        </div>
      </div>
    </div>
  );
}
