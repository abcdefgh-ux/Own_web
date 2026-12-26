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

const FOCUS_TICKER = [
  'PREDICTIVE MEDIA',
  'ATTRIBUTION',
  'AI SYSTEMS',
  'CONVERSION',
  'RETENTION',
];

export function AboutSection({ reducedMotion }: AboutSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const manifestoRef = useRef<HTMLParagraphElement>(null);
  const portraitImgRef = useRef<HTMLImageElement>(null);
  const [portraitFailed, setPortraitFailed] = useState(false);

  const words = splitIntoWordTokens(PORTFOLIO_CONTENT.about.manifesto);

  useEffect(() => {
    if (reducedMotion || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      const wordSpans = manifestoRef.current?.querySelectorAll<HTMLElement>('.about-word');
      if (wordSpans && wordSpans.length > 0) {
        gsap.fromTo(
          wordSpans,
          { opacity: 0.14, y: 14, filter: 'blur(6px)' },
          {
            opacity: 1,
            y: 0,
            filter: 'blur(0px)',
            stagger: 0.06,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: manifestoRef.current,
              start: 'top 84%',
              end: 'bottom 45%',
              scrub: 0.6,
            },
          }
        );
      }

      if (portraitImgRef.current) {
        gsap.fromTo(
          portraitImgRef.current,
          { scale: 1.14, yPercent: -5 },
          {
            scale: 1.0,
            yPercent: 5,
            ease: 'none',
            scrollTrigger: {
              trigger: portraitImgRef.current.parentElement,
              start: 'top bottom',
              end: 'bottom top',
              scrub: 0.5,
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
      className="relative py-24 lg:py-32"
    >
      <div className="mx-auto w-full max-w-[1320px] px-5 sm:px-8 lg:px-12 pb-20 lg:pb-28">
        <LiquidGlassCard
          tiltMaxDeg={2.5}
          reducedMotion={reducedMotion}
          className="rounded-[36px] p-7 sm:p-12 lg:p-16"
        >
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center lg:gap-14">
            {/* Word-by-word liquid blur-to-sharp manifesto */}
            <div className="lg:col-span-8">
              <span className="liquid-glass-pill mb-7 inline-flex items-center rounded-full px-4 py-1.5 text-[11px] font-semibold tracking-[0.06em] uppercase text-white/75">
                {PORTFOLIO_CONTENT.about.eyebrow}
              </span>

              <p
                ref={manifestoRef}
                data-testid="about-manifesto"
                className="font-display text-[clamp(1.6rem,3.1vw,2.75rem)] font-bold leading-[1.22] tracking-[-0.03em] text-white"
              >
                {words.map((word, idx) => (
                  <span
                    key={`${word}-${idx}`}
                    className="about-word mr-[0.26em] inline-block will-change-[transform,opacity,filter]"
                    style={{
                      opacity: reducedMotion ? 1 : 0.14,
                      filter: reducedMotion ? 'none' : 'blur(6px)',
                      transform: reducedMotion ? 'none' : 'translate3d(0, 14px, 0)',
                    }}
                  >
                    {word}
                  </span>
                ))}
              </p>
            </div>

            {/* Breathing liquid-glass monochrome portrait */}
            <div className="lg:col-span-4">
              <div className={reducedMotion ? '' : 'anim-buoyant-2'}>
                <div className="liquid-glass relative aspect-[4/5] w-full overflow-hidden rounded-[28px] p-2">
                  <div className="relative h-full w-full overflow-hidden rounded-[22px] bg-[#0B0B0D]">
                    {portraitFailed ? (
                      <div className="flex h-full w-full items-center justify-center font-display text-5xl font-black text-white/20">
                        {PORTFOLIO_CONTENT.identity.monogram}
                      </div>
                    ) : (
                      <img
                        ref={portraitImgRef}
                        src={PORTFOLIO_CONTENT.about.portrait}
                        alt={PORTFOLIO_CONTENT.about.portraitAlt}
                        loading="lazy"
                        decoding="async"
                        referrerPolicy="no-referrer"
                        onError={() => setPortraitFailed(true)}
                        className="h-full w-full object-cover object-top grayscale contrast-[1.1] will-change-transform"
                      />
                    )}
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#050506]/45 via-transparent to-transparent"
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </LiquidGlassCard>
      </div>

      {/* Seamless translucent kinetic water-glass marquee */}
      <VelocityMarquee
        items={FOCUS_TICKER}
        variant="default"
        direction="left"
        reducedMotion={reducedMotion}
      />
    </section>
  );
}
