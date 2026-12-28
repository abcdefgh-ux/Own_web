import { ArrowUpRight } from 'lucide-react';
import { PORTFOLIO_CONTENT, type CaseStudy } from '../content/portfolio';
import { LiquidGlassCard } from './LiquidGlassCard';

interface WorkSectionProps {
  reducedMotion: boolean;
  onSelectProject: (project: CaseStudy) => void;
}

export function WorkSection({ reducedMotion, onSelectProject }: WorkSectionProps) {
  const items = PORTFOLIO_CONTENT.work.items;

  return (
    <section
      id="work"
      className="relative flex flex-col justify-center py-20 lg:py-24"
    >
      <div className="mx-auto flex w-full max-w-[1380px] flex-col px-5 sm:px-8 lg:px-12">
        {/* Clean editorial header */}
        <div className="mb-8 flex flex-wrap items-end justify-between gap-4 lg:mb-10">
          <div>
            <h2 className="font-display text-3xl font-black tracking-[-0.04em] text-[#F4F9FD] sm:text-5xl">
              {PORTFOLIO_CONTENT.work.eyebrow}
            </h2>
            <p className="mt-2 max-w-xl text-[14px] leading-[1.6] text-[#BAE6FD]/80 sm:text-[15px]">
              {PORTFOLIO_CONTENT.work.subheading}
            </p>
          </div>
          <span className="text-[12px] font-semibold tracking-[0.04em] text-[#BAE6FD]/70 tabular-nums">
            0{items.length} Core Pillars
          </span>
        </div>

        {/* All 3 pillars visible side by side in one desktop screen — zero horizontal scroll needed */}
        <div className="grid grid-cols-1 gap-5 md:grid-cols-3 lg:gap-6">
          {items.map((project) => (
            <article key={project.id} className="flex">
              <LiquidGlassCard
                reducedMotion={reducedMotion}
                cursorLabel="VIEW"
                className="flex w-full flex-col rounded-[28px] p-2.5 sm:p-3"
              >
                <button
                  type="button"
                  onClick={() => onSelectProject(project)}
                  aria-label={`Open ${project.title}`}
                  className="relative flex aspect-[4/4.2] w-full flex-col justify-end overflow-hidden rounded-[22px] bg-[#04152D] text-left"
                >
                  <img
                    src={project.image}
                    alt={project.imageAlt}
                    loading="lazy"
                    decoding="async"
                    referrerPolicy="no-referrer"
                    className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.05]"
                  />

                  {/* Deep ocean gradient scrim for crisp 4.5:1+ contrast */}
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#04152D]/94 via-[#04152D]/36 to-[#04152D]/12"
                  />

                  {/* Minimal top row: index text + expand affordance */}
                  <span className="absolute left-4 top-4 font-display text-[12px] font-bold tabular-nums text-[#E0F2FE]/90 drop-shadow-sm">
                    {project.index}
                  </span>

                  <span
                    aria-hidden="true"
                    className="liquid-glass-pill absolute right-4 top-4 inline-flex h-9 w-9 items-center justify-center rounded-full text-white transition-transform duration-200 group-hover:scale-105 group-hover:bg-white group-hover:text-[#04152D]"
                  >
                    <ArrowUpRight className="h-4 w-4" />
                  </span>

                  {/* Focused bottom glass card — Title + Subtitle (equal height across all 3 pillars) */}
                  <div className="liquid-glass-strong relative z-10 m-3 flex min-h-[116px] flex-col justify-center rounded-[18px] px-4 py-4 sm:px-5">
                    <h3 className="font-display text-xl font-black leading-[1.12] tracking-[-0.03em] text-white sm:text-[1.4rem]">
                      {project.title}
                    </h3>
                    <p className="mt-1.5 text-[12.5px] leading-[1.48] text-[#BAE6FD]/90 sm:text-[13px]">
                      {project.subtitle}
                    </p>
                  </div>
                </button>
              </LiquidGlassCard>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
