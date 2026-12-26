import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowUpRight } from 'lucide-react';
import { PORTFOLIO_CONTENT, type CaseStudy } from '../content/portfolio';
import { FrostCardOverlay } from './FrostCardOverlay';

gsap.registerPlugin(ScrollTrigger);

interface WorkSectionProps {
  reducedMotion: boolean;
  onSelectProject: (project: CaseStudy) => void;
}

export function WorkSection({ reducedMotion, onSelectProject }: WorkSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const progressBarRef = useRef<HTMLDivElement>(null);
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    if (!sectionRef.current || !trackRef.current) return;

    const mm = gsap.matchMedia();

    mm.add('(min-width: 1024px)', () => {
      if (reducedMotion) return;

      const section = sectionRef.current!;
      const track = trackRef.current!;

      const getScrollAmount = () => Math.max(0, track.scrollWidth - window.innerWidth + 96);

      const tween = gsap.to(track, {
        x: () => -getScrollAmount(),
        ease: 'none',
        scrollTrigger: {
          trigger: section,
          pin: true,
          scrub: 0.75,
          start: 'top top',
          end: () => `+=${Math.max(900, getScrollAmount() * 1.15)}`,
          invalidateOnRefresh: true,
          anticipatePin: 1,
          onUpdate: (self) => {
            if (progressBarRef.current) {
              progressBarRef.current.style.transform = `scaleX(${self.progress.toFixed(4)})`;
            }
            const total = PORTFOLIO_CONTENT.work.items.length;
            const nextIdx = Math.min(total - 1, Math.floor(self.progress * total));
            setActiveIndex((prev) => (prev === nextIdx ? prev : nextIdx));
          },
        },
      });

      // Compositor-only wipe reveal on card curtains as they enter viewport
      const wipes = section.querySelectorAll<HTMLElement>('.work-image-wipe');
      wipes.forEach((wipe) => {
        gsap.fromTo(
          wipe,
          { scaleX: 1 },
          {
            scaleX: 0,
            duration: 0.9,
            ease: 'power3.out',
            transformOrigin: 'right center',
            scrollTrigger: {
              trigger: section,
              start: 'top 75%',
              once: true,
            },
          }
        );
      });

      return () => {
        tween.kill();
      };
    });

    mm.add('(max-width: 1023px)', () => {
      if (reducedMotion) return;
      const wipes = sectionRef.current?.querySelectorAll<HTMLElement>('.work-image-wipe');
      wipes?.forEach((wipe) => {
        gsap.fromTo(
          wipe,
          { scaleX: 1 },
          {
            scaleX: 0,
            duration: 0.75,
            ease: 'power3.out',
            transformOrigin: 'right center',
            scrollTrigger: {
              trigger: wipe.parentElement,
              start: 'top 85%',
              once: true,
            },
          }
        );
      });
    });

    return () => mm.revert();
  }, [reducedMotion]);

  const items = PORTFOLIO_CONTENT.work.items;

  return (
    <section
      id="work"
      ref={sectionRef}
      className="relative border-b border-[#F5F5F3]/14 bg-[#0A0A0A] py-20 lg:flex lg:min-h-[100svh] lg:flex-col lg:justify-between lg:overflow-hidden lg:pt-20 lg:pb-8"
    >
      {/* Section Header */}
      <div className="mx-auto w-full max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <div className="flex flex-col gap-5 border-b border-[#F5F5F3]/14 pb-6 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="text-[12px] font-semibold tracking-[0.06em] text-[#A3A3A0]">
              {PORTFOLIO_CONTENT.work.eyebrow}
            </p>
            <h2 className="balance-text mt-2.5 font-display text-3xl font-extrabold leading-[1.02] tracking-[-0.035em] text-[#F5F5F3] sm:text-4xl lg:text-[2.95rem]">
              {PORTFOLIO_CONTENT.work.heading}
            </h2>
          </div>

          <div className="flex flex-col gap-2.5 lg:max-w-[38ch] lg:items-end lg:text-right">
            <p className="text-[14px] leading-[1.58] text-[#A3A3A0]">
              {PORTFOLIO_CONTENT.work.subheading}
            </p>
            <p className="hidden text-[12px] font-semibold text-[#E5E5E0] tabular-nums lg:block">
              {String(activeIndex + 1).padStart(2, '0')} / {String(items.length).padStart(2, '0')}
            </p>
          </div>
        </div>
      </div>

      {/* Desktop: Pinned horizontal gallery track · Mobile/Tablet: Clean vertical stack */}
      <div className="mt-10 w-full lg:mt-6 lg:overflow-visible">
        <div
          ref={trackRef}
          className="grid grid-cols-1 gap-10 px-5 sm:px-8 md:grid-cols-2 lg:flex lg:w-max lg:flex-nowrap lg:gap-8 lg:px-12 lg:will-change-transform"
        >
          {items.map((project, index) => {
            const hasFailed = failedImages[project.id];
            return (
              <article
                key={project.id}
                className="group flex flex-col border-b border-[#F5F5F3]/14 pb-8 lg:w-[clamp(23rem,31vw,29.5rem)] lg:shrink-0 lg:border-b-0 lg:border-r lg:pb-0 lg:pr-8 lg:last:border-r-0 lg:last:pr-0"
              >
                <button
                  type="button"
                  onClick={() => onSelectProject(project)}
                  data-cursor="VIEW"
                  aria-label={`Open case study ${project.title} for ${project.client}`}
                  className="flex h-full w-full flex-col text-left focus-visible:outline-offset-4"
                >
                  {/* Visual frame with wipe curtain */}
                  <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#141414]">
                    {hasFailed ? (
                      <div className="flex h-full w-full flex-col items-center justify-center bg-[#141414] p-6 text-center">
                        <span className="font-display text-5xl font-black text-[#2A2A2A] tabular-nums">
                          {project.index}
                        </span>
                        <span className="mt-2 text-xs text-[#A3A3A0]">{project.client}</span>
                      </div>
                    ) : (
                      <img
                        src={project.image}
                        alt={project.imageAlt}
                        loading={index === 0 ? 'eager' : 'lazy'}
                        decoding="async"
                        referrerPolicy="no-referrer"
                        onError={() =>
                          setFailedImages((prev) => ({ ...prev, [project.id]: true }))
                        }
                        className="h-full w-full object-cover grayscale contrast-[1.06] transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.04]"
                      />
                    )}
                    {!reducedMotion && (
                      <div
                        aria-hidden="true"
                        className="work-image-wipe pointer-events-none absolute inset-0 bg-[#141414] will-change-transform"
                      />
                    )}
                    <FrostCardOverlay />
                  </div>

                  {/* Unboxed editorial metadata */}
                  <div className="mt-5 flex items-center justify-between gap-4 text-[12px] text-[#A3A3A0]">
                    <span className="tabular-nums">
                      {project.index} · {project.client} · {project.year}
                    </span>
                    <ArrowUpRight
                      className="h-4 w-4 text-[#A3A3A0] transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[#F5F5F3]"
                      aria-hidden="true"
                    />
                  </div>

                  <h3 className="mt-2.5 font-display text-xl font-bold leading-[1.15] tracking-[-0.025em] text-[#F5F5F3] transition-opacity duration-200 group-hover:opacity-85 sm:text-2xl">
                    {project.title}
                  </h3>

                  <p className="mt-2 mb-5 line-clamp-2 text-[14px] leading-[1.6] text-[#A3A3A0]">
                    {project.summary}
                  </p>

                  {/* Bottom result line anchored cleanly */}
                  <div className="mt-auto flex items-baseline justify-between gap-4 border-t border-[#F5F5F3]/12 pt-5">
                    <span className="font-display text-2xl font-extrabold tracking-[-0.03em] text-[#F5F5F3] tabular-nums">
                      {project.headlineMetric}
                    </span>
                    <span className="text-[12px] text-[#A3A3A0] text-right">
                      {project.headlineUnit}
                    </span>
                  </div>
                </button>
              </article>
            );
          })}
        </div>
      </div>

      {/* Desktop horizontal progress rail */}
      <div className="mx-auto mt-6 hidden w-full max-w-[1440px] px-12 lg:block">
        <div className="relative h-px w-full bg-[#F5F5F3]/15">
          <div
            ref={progressBarRef}
            className="absolute inset-y-0 left-0 w-full origin-left bg-[#F5F5F3] will-change-transform"
            style={{ transform: 'scaleX(0.08)' }}
          />
        </div>
      </div>
    </section>
  );
}
