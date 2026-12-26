import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowUpRight } from 'lucide-react';
import { PORTFOLIO_CONTENT, type CaseStudy } from '../content/portfolio';
import { computeScrollSkew } from '../utils/awwwardsMath';
import { LiquidGlassCard } from './LiquidGlassCard';

gsap.registerPlugin(ScrollTrigger);

interface WorkSectionProps {
  reducedMotion: boolean;
  onSelectProject: (project: CaseStudy) => void;
}

export function WorkSection({ reducedMotion, onSelectProject }: WorkSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const trackWrapperRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [scrollProgress, setScrollProgress] = useState(0);

  const items = PORTFOLIO_CONTENT.work.items;

  useEffect(() => {
    if (reducedMotion || !sectionRef.current || !trackRef.current || !trackWrapperRef.current) {
      return;
    }

    const mm = gsap.matchMedia();

    mm.add('(min-width: 1024px)', () => {
      const track = trackRef.current;
      const wrapper = trackWrapperRef.current;
      if (!track || !wrapper) return;

      const getDistance = () => Math.max(0, track.scrollWidth - wrapper.clientWidth);

      const skewSetter = gsap.quickTo(track, 'skewX', {
        duration: 0.35,
        ease: 'power3.out',
      });

      const tween = gsap.to(track, {
        x: () => -getDistance(),
        ease: 'none',
        scrollTrigger: {
          trigger: sectionRef.current,
          pin: true,
          scrub: 0.8,
          start: 'top top',
          end: () => `+=${Math.max(950, getDistance() + 260)}`,
          invalidateOnRefresh: true,
          onUpdate: (self) => {
            setScrollProgress(self.progress);
            const idx = Math.min(items.length - 1, Math.round(self.progress * (items.length - 1)));
            setActiveIndex(idx);
            skewSetter(computeScrollSkew(self.getVelocity(), 0.0022, 4.5));
          },
          onScrubComplete: () => {
            skewSetter(0);
          },
        },
      });

      return () => {
        skewSetter(0);
        tween.kill();
      };
    });

    return () => mm.revert();
  }, [reducedMotion, items.length]);

  const jumpToCard = (idx: number) => {
    setActiveIndex(idx);
    const triggers = ScrollTrigger.getAll();
    const st = triggers.find((t) => t.trigger === sectionRef.current);
    if (st) {
      const progress = idx / Math.max(1, items.length - 1);
      window.scrollTo({
        top: st.start + (st.end - st.start) * progress,
        behavior: reducedMotion ? 'auto' : 'smooth',
      });
    }
  };

  return (
    <section
      id="work"
      ref={sectionRef}
      className="relative flex flex-col justify-center overflow-hidden py-24 lg:min-h-[100svh] lg:pt-24 lg:pb-12"
    >
      <div className="mx-auto flex w-full max-w-[1440px] flex-col px-5 sm:px-8 lg:px-12">
        {/* Ultra-focused header bar */}
        <div className="mb-7 flex flex-wrap items-center justify-between gap-4 lg:mb-8">
          <div className="flex items-baseline gap-4">
            <h2 className="font-display text-3xl font-black tracking-[-0.04em] text-white sm:text-5xl">
              {PORTFOLIO_CONTENT.work.eyebrow}
            </h2>
            <span className="font-display text-sm font-semibold tabular-nums text-white/45">
              0{activeIndex + 1} / 0{items.length}
            </span>
          </div>

          {/* Liquid glass chapter pill selector (desktop) */}
          <div
            role="group"
            aria-label="Jump to project"
            className="liquid-glass-pill hidden items-center gap-1 rounded-full p-1 lg:flex"
          >
            {items.map((item, idx) => (
              <button
                key={item.id}
                type="button"
                onClick={() => jumpToCard(idx)}
                data-cursor={item.index}
                aria-label={`Jump to ${item.title}`}
                className={`h-8 rounded-full px-3.5 font-display text-[12px] font-bold tabular-nums transition-all duration-300 ${
                  activeIndex === idx
                    ? 'liquid-glass-white'
                    : 'text-white/60 hover:bg-white/10 hover:text-white'
                }`}
              >
                {item.index}
              </button>
            ))}
          </div>
        </div>

        {/* Liquid glass squircle cards: pinned horizontal on desktop, stacked on mobile */}
        <div ref={trackWrapperRef} className="w-full overflow-visible">
          <div
            ref={trackRef}
            className="flex flex-col gap-6 lg:w-max lg:flex-row lg:gap-7 lg:pr-24 will-change-transform"
          >
            {items.map((project) => (
              <article
                key={project.id}
                className="w-full lg:w-[440px] xl:w-[480px] lg:shrink-0"
              >
                <LiquidGlassCard
                  tiltMaxDeg={6}
                  reducedMotion={reducedMotion}
                  cursorLabel="VIEW"
                  className="rounded-[32px] p-2.5 sm:p-3"
                >
                  <button
                    type="button"
                    onClick={() => onSelectProject(project)}
                    aria-label={`Open case study ${project.title}`}
                    className="relative block aspect-[4/3.85] w-full overflow-hidden rounded-[24px] bg-[#0B0B0D] text-left"
                  >
                    <img
                      src={project.image}
                      alt={project.imageAlt}
                      loading="lazy"
                      decoding="async"
                      referrerPolicy="no-referrer"
                      className="h-full w-full object-cover grayscale contrast-[1.12] transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-108"
                    />

                    {/* Subtle specular light sweep on hover */}
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#050506]/90 via-[#050506]/18 to-transparent"
                    />

                    {/* Floating top index glass pill */}
                    <span className="liquid-glass-pill absolute left-4 top-4 inline-flex h-8 items-center rounded-full px-3.5 font-display text-[11px] font-bold tabular-nums text-white">
                      {project.index}
                    </span>

                    {/* Floating top-right expand droplet */}
                    <span
                      aria-hidden="true"
                      className="liquid-glass-pill absolute right-4 top-4 inline-flex h-9 w-9 items-center justify-center rounded-full text-white transition-transform duration-300 group-hover:scale-110 group-hover:bg-white group-hover:text-[#050506]"
                    >
                      <ArrowUpRight className="h-4 w-4" />
                    </span>

                    {/* Focused bottom frosted overlay — Title + Hero Metric ONLY */}
                    <div className="liquid-glass-strong absolute inset-x-3 bottom-3 flex items-center justify-between gap-3 rounded-[20px] px-4 py-3.5 sm:px-5 sm:py-4">
                      <div className="min-w-0">
                        <h3 className="line-clamp-2 font-display text-[15px] font-bold leading-[1.2] tracking-[-0.02em] text-white sm:text-[18px]">
                          {project.title}
                        </h3>
                        <p className="mt-0.5 truncate text-[11px] text-white/60 sm:text-[12px]">
                          {project.client}
                        </p>
                      </div>

                      <span className="shrink-0 font-display text-2xl font-black tracking-[-0.04em] text-white tabular-nums sm:text-[1.75rem]">
                        {project.headlineMetric}
                      </span>
                    </div>
                  </button>
                </LiquidGlassCard>
              </article>
            ))}
          </div>
        </div>

        {/* Minimal liquid progress hairline (desktop) */}
        <div className="mt-9 hidden h-1 w-full overflow-hidden rounded-full bg-white/10 lg:block">
          <div
            className="h-full origin-left rounded-full bg-gradient-to-r from-white/50 to-white transition-transform duration-150 will-change-transform"
            style={{ transform: `scaleX(${Math.max(0.08, scrollProgress).toFixed(3)})` }}
          />
        </div>
      </div>
    </section>
  );
}
