import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { PORTFOLIO_CONTENT } from '../content/portfolio';
import { splitIntoWordTokens } from '../utils/portfolioMath';
import { LiquidGlassCard } from './LiquidGlassCard';
import { VelocityMarquee } from './VelocityMarquee';

gsap.registerPlugin(ScrollTrigger);

interface AboutSectionProps {
  reducedMotion: boolean;
}

export function AboutSection({ reducedMotion }: AboutSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const manifestoRef = useRef<HTMLParagraphElement>(null);
  const [portraitFailed, setPortraitFailed] = useState(false);

  const words = splitIntoWordTokens(PORTFOLIO_CONTENT.about.manifesto);

  useEffect(() => {
    if (reducedMotion || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      const wordSpans = manifestoRef.current?.querySelectorAll<HTMLElement>('.about-word');
      if (wordSpans && wordSpans.length > 0) {
        // Pure compositor-only opacity + transform reveal (zero blur filter lag)
        gsap.fromTo(
          wordSpans,
          { opacity: 0.22, y: 8 },
          {
            opacity: 1,
            y: 0,
            stagger: 0.04,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: manifestoRef.current,
              start: 'top 92%',
              end: 'bottom 76%',
              scrub: 0.35,
            },
          }
        );
      }
    }, sectionRef);

    return () => ctx.revert();
  }, [reducedMotion]);

  return (
    <section
      id="about"
      ref={sectionRef}
      className="relative py-16 lg:py-24"
    >
      <div className="mx-auto w-full max-w-[1320px] px-5 pb-16 sm:px-8 lg:px-12 lg:pb-24">
        <LiquidGlassCard
          reducedMotion={reducedMotion}
          className="rounded-[34px] p-7 sm:p-11 lg:p-14"
        >
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center lg:gap-12">
            {/* Word-by-word smooth reveal bio */}
            <div className="lg:col-span-8">
              <p className="mb-5 text-[12px] font-semibold tracking-[0.06em] uppercase text-[#7DD3FC]">
                {PORTFOLIO_CONTENT.about.eyebrow}
              </p>

              <p
                ref={manifestoRef}
                data-testid="about-manifesto"
                className="font-display text-[clamp(1.38rem,2.45vw,2.15rem)] font-bold leading-[1.32] tracking-[-0.025em] text-[#F4F9FD]"
              >
                {words.map((word, idx) => (
                  <span
                    key={`${word}-${idx}`}
                    className="about-word mr-[0.26em] inline-block will-change-[transform,opacity]"
                    style={{
                      opacity: reducedMotion ? 1 : 0.22,
                      transform: reducedMotion ? 'none' : 'translate3d(0, 8px, 0)',
                    }}
                  >
                    {word}
                  </span>
                ))}
              </p>

              {/* Quiet unboxed interest metadata separated by typographic dots */}
              <p className="mt-7 flex flex-wrap items-center gap-x-2.5 gap-y-1 text-[13px] font-medium text-[#BAE6FD]/85">
                {PORTFOLIO_CONTENT.about.interests.map((interest, idx) => (
                  <span key={interest} className="inline-flex items-center gap-2.5">
                    {idx > 0 && (
                      <span aria-hidden="true" className="text-[#38BDF8]/70">
                        ·
                      </span>
                    )}
                    <span>{interest}</span>
                  </span>
                ))}
              </p>
            </div>

            {/* Crisp Pixel Art Avatar */}
            <div className="lg:col-span-4">
              <div className="mx-auto max-w-[320px] lg:max-w-none">
                <div className="liquid-glass relative aspect-square w-full overflow-hidden rounded-[28px] p-2.5">
                  <div className="relative h-full w-full overflow-hidden rounded-[20px] bg-[#04152D]">
                    {portraitFailed ? (
                      <div className="flex h-full w-full items-center justify-center font-display text-5xl font-black text-[#BAE6FD]/40">
                        {PORTFOLIO_CONTENT.identity.monogram}
                      </div>
                    ) : (
                      <img
                        src={PORTFOLIO_CONTENT.about.portrait}
                        alt={PORTFOLIO_CONTENT.about.portraitAlt}
                        loading="lazy"
                        decoding="async"
                        referrerPolicy="no-referrer"
                        onError={() => setPortraitFailed(true)}
                        className="pixel-art h-full w-full object-cover"
                      />
                    )}
                  </div>
                </div>
                <p className="mt-3 text-center text-[12px] font-medium text-[#BAE6FD]/75">
                  {PORTFOLIO_CONTENT.about.portraitCaption}
                </p>
              </div>
            </div>
          </div>
        </LiquidGlassCard>
      </div>

      {/* Seamless 5-word ocean-glass marquee */}
      <VelocityMarquee
        items={PORTFOLIO_CONTENT.marqueeWords}
        variant="default"
        direction="left"
        reducedMotion={reducedMotion}
      />
    </section>
  );
}
