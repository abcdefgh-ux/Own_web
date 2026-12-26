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
      className="fixed inset-0 z-[80] flex items-center justify-center bg-[#050505]/92 p-0 sm:p-6 lg:p-10"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="relative flex h-full w-full max-w-[1160px] flex-col overflow-y-auto border border-[#F5F5F3]/18 bg-[#0A0A0A] sm:max-h-[92vh]">
        {/* Top bar */}
        <div className="sticky top-0 z-10 flex items-center justify-between gap-4 border-b border-[#F5F5F3]/14 bg-[#0A0A0A]/95 px-5 py-4 backdrop-blur-md sm:px-8">
          <p className="text-[12px] font-medium text-[#A3A3A0] tabular-nums">
            Case Study {project.index} · {project.client} · {project.year}
          </p>
          <button
            ref={closeButtonRef}
            type="button"
            onClick={onClose}
            data-cursor="CLOSE"
            aria-label="Close case study"
            className="inline-flex h-10 w-10 items-center justify-center border border-[#F5F5F3]/25 text-[#F5F5F3] hover:bg-[#F5F5F3] hover:text-[#0A0A0A] transition-colors"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        {/* Body */}
        <div className="flex-1 px-5 py-8 sm:px-8 sm:py-10 lg:px-12">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start">
            <div className="lg:col-span-7">
              <p className="text-[12px] font-medium text-[#A3A3A0]">{project.sector}</p>
              <h2
                id="case-study-modal-title"
                className="balance-text mt-2 font-display text-3xl font-extrabold leading-[1.04] tracking-[-0.03em] text-[#F5F5F3] sm:text-4xl"
              >
                {project.title}
              </h2>
              <p className="mt-4 max-w-[60ch] text-[15px] leading-[1.68] text-[#C8C8C4]">
                {project.summary}
              </p>
            </div>

            <div className="lg:col-span-5">
              <div className="aspect-[4/3] w-full overflow-hidden bg-[#141414]">
                <img
                  src={project.image}
                  alt={project.imageAlt}
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-cover grayscale contrast-[1.06]"
                />
              </div>
            </div>
          </div>

          {/* Outcomes ledger */}
          <div className="mt-10 grid grid-cols-1 divide-y divide-[#F5F5F3]/14 border-y border-[#F5F5F3]/14 sm:grid-cols-3 sm:divide-x sm:divide-y-0">
            {project.outcomes.map((outcome) => (
              <div key={outcome.label} className="py-5 sm:px-6 sm:first:pl-0 sm:last:pr-0">
                <p className="font-display text-3xl font-extrabold tracking-[-0.03em] text-[#F5F5F3] tabular-nums">
                  {outcome.metric}
                </p>
                <p className="mt-1 text-[13px] text-[#A3A3A0]">{outcome.label}</p>
              </div>
            ))}
          </div>

          {/* Narrative */}
          <div className="mt-10 grid grid-cols-1 gap-10 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <h3 className="text-[12px] font-semibold tracking-[0.05em] text-[#A3A3A0]">
                Challenge
              </h3>
              <p className="mt-3 text-[15px] leading-[1.7] text-[#D4D4D0]">
                {project.challenge}
              </p>

              <h3 className="mt-8 text-[12px] font-semibold tracking-[0.05em] text-[#A3A3A0]">
                Systems & Tooling
              </h3>
              <p className="mt-3 text-[14px] leading-[1.7] text-[#C8C8C4]">
                {project.stack.join(' · ')}
              </p>
            </div>

            <div className="lg:col-span-7">
              <h3 className="text-[12px] font-semibold tracking-[0.05em] text-[#A3A3A0]">
                Approach & Execution
              </h3>
              <ol className="mt-4 divide-y divide-[#F5F5F3]/12 border-t border-[#F5F5F3]/12">
                {project.approach.map((step, i) => (
                  <li key={step} className="flex gap-5 py-4 text-[15px] leading-[1.65] text-[#D4D4D0]">
                    <span className="font-display text-sm font-bold text-[#8E8E8A] tabular-nums">
                      0{i + 1}
                    </span>
                    <span>{step}</span>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </div>

        {/* Footer project stepper */}
        <div className="mt-auto flex items-center justify-between gap-4 border-t border-[#F5F5F3]/14 px-5 py-4 sm:px-8">
          <button
            type="button"
            onClick={() => onSelectProject(prevProject)}
            className="inline-flex items-center gap-2 text-[13px] font-semibold text-[#D4D4D0] hover:text-[#F5F5F3] transition-colors py-1"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>Previous</span>
          </button>

          <button
            type="button"
            onClick={() => onSelectProject(nextProject)}
            className="inline-flex items-center gap-2 text-[13px] font-semibold text-[#D4D4D0] hover:text-[#F5F5F3] transition-colors py-1"
          >
            <span>Next Project</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      </div>
    </div>
  );
}
