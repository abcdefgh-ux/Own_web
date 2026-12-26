import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { PORTFOLIO_CONTENT } from '../content/portfolio';
import { splitIntoWordTokens } from '../utils/portfolioMath';

gsap.registerPlugin(ScrollTrigger);

interface AboutSectionProps {
  reducedMotion: boolean;
}

export function AboutSection({ reducedMotion }: AboutSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const manifestoRef = useRef<HTMLParagraphElement>(null);
  const portraitCurtainRef = useRef<HTMLDivElement>(null);
  const [portraitFailed, setPortraitFailed] = useState(false);

  const words = splitIntoWordTokens(PORTFOLIO_CONTENT.about.manifesto);

  useEffect(() => {
    if (reducedMotion || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      const wordSpans = manifestoRef.current?.querySelectorAll<HTMLElement>('.about-word');
      if (wordSpans && wordSpans.length > 0) {
        gsap.fromTo(
          wordSpans,
          { opacity: 0.16 },
          {
            opacity: 1,
            stagger: 0.08,
            ease: 'none',
            scrollTrigger: {
              trigger: manifestoRef.current,
              start: 'top 80%',
              end: 'bottom 42%',
              scrub: 0.5,
            },
          }
        );
      }

      if (portraitCurtainRef.current) {
        gsap.fromTo(
          portraitCurtainRef.current,
          { scaleY: 1 },
          {
            scaleY: 0,
            duration: 0.95,
            ease: 'power3.out',
            transformOrigin: 'top center',
            scrollTrigger: {
              trigger: portraitCurtainRef.current.parentElement,
              start: 'top 80%',
              once: true,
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
      className="relative border-b border-[#F5F5F3]/14 bg-[#0A0A0A] py-24 lg:py-32"
    >
      <div className="mx-auto w-full max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <div className="flex flex-col gap-3 border-b border-[#F5F5F3]/14 pb-6 sm:flex-row sm:items-end sm:justify-between">
          <p className="text-[12px] font-semibold tracking-[0.06em] text-[#A3A3A0]">
            {PORTFOLIO_CONTENT.about.eyebrow}
          </p>
          <p className="text-[13px] text-[#A3A3A0]">{PORTFOLIO_CONTENT.about.heading}</p>
        </div>

        {/* Main About split: Word-by-word manifesto + Editorial Portrait */}
        <div className="mt-12 grid grid-cols-1 gap-12 lg:mt-16 lg:grid-cols-12 lg:items-start lg:gap-14">
          <div className="lg:col-span-8">
            <p
              ref={manifestoRef}
              data-testid="about-manifesto"
              className="font-display text-[clamp(1.65rem,3.3vw,3rem)] font-bold leading-[1.2] tracking-[-0.028em] text-[#F5F5F3]"
            >
              {words.map((word, idx) => (
                <span
                  key={`${word}-${idx}`}
                  className="about-word mr-[0.26em] inline-block will-change-[opacity]"
                  style={{ opacity: reducedMotion ? 1 : 0.16 }}
                >
                  {word}
                </span>
              ))}
            </p>

            {/* Principles ledger */}
            <div className="mt-14 grid grid-cols-1 gap-8 border-t border-[#F5F5F3]/14 pt-8 md:grid-cols-3">
              {PORTFOLIO_CONTENT.about.principles.map((principle, idx) => (
                <div key={principle.title} className="space-y-2.5">
                  <p className="font-display text-xs font-bold text-[#8E8E8A] tabular-nums">
                    0{idx + 1}
                  </p>
                  <h3 className="font-display text-lg font-bold tracking-[-0.02em] text-[#F5F5F3]">
                    {principle.title}
                  </h3>
                  <p className="text-[14px] leading-[1.65] text-[#A3A3A0]">
                    {principle.body}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-4">
            <figure>
              <div className="relative aspect-[3/4] w-full overflow-hidden bg-[#141414]">
                {portraitFailed ? (
                  <div className="flex h-full w-full flex-col items-center justify-center bg-[#141414] p-8 text-center">
                    <span className="font-display text-5xl font-black text-[#2F2F2F]">
                      {PORTFOLIO_CONTENT.identity.monogram}
                    </span>
                    <span className="mt-3 text-xs text-[#A3A3A0]">
                      {PORTFOLIO_CONTENT.identity.fullName}
                    </span>
                  </div>
                ) : (
                  <img
                    src={PORTFOLIO_CONTENT.about.portrait}
                    alt={PORTFOLIO_CONTENT.about.portraitAlt}
                    loading="lazy"
                    decoding="async"
                    referrerPolicy="no-referrer"
                    onError={() => setPortraitFailed(true)}
                    className="h-full w-full object-cover object-top grayscale contrast-[1.06]"
                  />
                )}
                {!reducedMotion && (
                  <div
                    ref={portraitCurtainRef}
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-[#141414] will-change-transform"
                  />
                )}
              </div>
              <figcaption className="mt-3 text-[12px] text-[#8E8E8A]">
                {PORTFOLIO_CONTENT.about.portraitCaption}
              </figcaption>
            </figure>
          </div>
        </div>

        {/* Experience ledger */}
        <div className="mt-16 border-t border-[#F5F5F3]/14 pt-10 lg:mt-20">
          <h3 className="text-[12px] font-semibold tracking-[0.06em] text-[#A3A3A0]">
            Experience
          </h3>
          <div className="mt-4 divide-y divide-[#F5F5F3]/12 border-b border-[#F5F5F3]/12">
            {PORTFOLIO_CONTENT.about.experience.map((item) => (
              <div
                key={item.period}
                className="grid grid-cols-1 gap-2 py-5 md:grid-cols-12 md:items-baseline md:gap-6"
              >
                <p className="text-[13px] text-[#8E8E8A] tabular-nums md:col-span-3">
                  {item.period}
                </p>
                <p className="font-display text-lg font-bold tracking-[-0.02em] text-[#F5F5F3] md:col-span-4">
                  {item.role}
                </p>
                <p className="text-[14px] text-[#A3A3A0] md:col-span-5 md:text-right">
                  {item.focus}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
