import { useEffect, useRef } from 'react';
import { ArrowDownRight } from 'lucide-react';
import { PORTFOLIO_CONTENT } from '../content/portfolio';
import {
  computeGlyphDisplacement,
  computeHeroMorphState,
  type PointerPoint,
} from '../utils/portfolioMath';
import { MagneticButton } from './MagneticButton';
import { FrostGlassBar } from './FrostGlassBar';
import { SnowLedge } from './SnowLedge';

interface HeroSectionProps {
  heroScrollProgress: number;
  reducedMotion: boolean;
  onNavigate: (href: string) => void;
  onOpenInquiry: () => void;
  onSubmitQuickDraft: (draft: string) => void;
}

interface GlyphCacheItem {
  el: HTMLSpanElement;
  cx: number;
  cy: number;
  x: number;
  y: number;
  skewX: number;
  scaleY: number;
  scaleX: number;
}

export function HeroSection({
  heroScrollProgress,
  reducedMotion,
  onNavigate,
  onOpenInquiry,
  onSubmitQuickDraft,
}: HeroSectionProps) {
  const heroRef = useRef<HTMLElement>(null);
  const nameStageRef = useRef<HTMLDivElement>(null);
  const glyphRefs = useRef<Array<HTMLSpanElement | null>>([]);
  const morph = computeHeroMorphState(heroScrollProgress);

  const lines = [
    PORTFOLIO_CONTENT.identity.firstLineName,
    PORTFOLIO_CONTENT.identity.secondLineName,
  ];

  // Assign stable flat glyph indices across both lines
  let runningIndex = 0;

  useEffect(() => {
    if (reducedMotion || !nameStageRef.current) return;

    const stage = nameStageRef.current;
    const cache: GlyphCacheItem[] = [];
    let pointer: PointerPoint | null = null;
    let rafId = 0;
    let activeLoop = false;

    const measureGlyphs = () => {
      cache.length = 0;
      const stageRect = stage.getBoundingClientRect();
      glyphRefs.current.forEach((el) => {
        if (!el) return;
        const rect = el.getBoundingClientRect();
        cache.push({
          el,
          cx: rect.left - stageRect.left + rect.width / 2,
          cy: rect.top - stageRect.top + rect.height / 2,
          x: 0,
          y: 0,
          skewX: 0,
          scaleY: 1,
          scaleX: 1,
        });
      });
    };

    measureGlyphs();

    const step = () => {
      let maxDelta = 0;

      for (let i = 0; i < cache.length; i++) {
        const g = cache[i];
        const target = computeGlyphDisplacement(
          { x: g.cx, y: g.cy },
          pointer,
          {
            radius: window.innerWidth < 640 ? 150 : 270,
            maxTranslateX: window.innerWidth < 640 ? 14 : 26,
            maxTranslateY: window.innerWidth < 640 ? 18 : 34,
            maxSkew: 15,
            maxScaleY: 0.26,
            reducedMotion,
          }
        );

        g.x += (target.translateX - g.x) * 0.16;
        g.y += (target.translateY - g.y) * 0.16;
        g.skewX += (target.skewX - g.skewX) * 0.16;
        g.scaleY += (target.scaleY - g.scaleY) * 0.16;
        g.scaleX += (target.scaleX - g.scaleX) * 0.16;

        maxDelta = Math.max(
          maxDelta,
          Math.abs(target.translateX - g.x),
          Math.abs(target.translateY - g.y),
          Math.abs(target.skewX - g.skewX)
        );

        if (
          Math.abs(g.x) < 0.04 &&
          Math.abs(g.y) < 0.04 &&
          Math.abs(g.skewX) < 0.04 &&
          Math.abs(g.scaleY - 1) < 0.002 &&
          !pointer
        ) {
          g.el.style.transform = 'translate3d(0px, 0px, 0px)';
        } else {
          g.el.style.transform = `translate3d(${g.x.toFixed(2)}px, ${g.y.toFixed(2)}px, 0) skewX(${g.skewX.toFixed(2)}deg) scale(${g.scaleX.toFixed(3)}, ${g.scaleY.toFixed(3)})`;
        }
      }

      if (pointer || maxDelta > 0.08) {
        rafId = requestAnimationFrame(step);
      } else {
        activeLoop = false;
      }
    };

    const kickLoop = () => {
      if (!activeLoop) {
        activeLoop = true;
        rafId = requestAnimationFrame(step);
      }
    };

    const updatePointer = (clientX: number, clientY: number) => {
      const rect = stage.getBoundingClientRect();
      pointer = { x: clientX - rect.left, y: clientY - rect.top };
      kickLoop();
    };

    const onPointerMove = (e: PointerEvent) => {
      updatePointer(e.clientX, e.clientY);
    };

    const onPointerLeave = () => {
      pointer = null;
      kickLoop();
    };

    const onTouchMove = (e: TouchEvent) => {
      if (e.touches.length > 0) {
        updatePointer(e.touches[0].clientX, e.touches[0].clientY);
      }
    };

    const onTouchEnd = () => {
      pointer = null;
      kickLoop();
    };

    const onResize = () => {
      measureGlyphs();
      kickLoop();
    };

    const heroEl = heroRef.current;
    heroEl?.addEventListener('pointermove', onPointerMove, { passive: true });
    heroEl?.addEventListener('pointerleave', onPointerLeave);
    stage.addEventListener('touchmove', onTouchMove, { passive: true });
    stage.addEventListener('touchend', onTouchEnd);
    stage.addEventListener('touchcancel', onTouchEnd);
    window.addEventListener('resize', onResize);

    // Re-measure once web fonts finish loading so glyph centers are razor accurate
    if (document.fonts?.ready) {
      document.fonts.ready.then(() => {
        measureGlyphs();
      });
    }

    return () => {
      cancelAnimationFrame(rafId);
      heroEl?.removeEventListener('pointermove', onPointerMove);
      heroEl?.removeEventListener('pointerleave', onPointerLeave);
      stage.removeEventListener('touchmove', onTouchMove);
      stage.removeEventListener('touchend', onTouchEnd);
      stage.removeEventListener('touchcancel', onTouchEnd);
      window.removeEventListener('resize', onResize);
    };
  }, [reducedMotion]);

  return (
    <section
      id="top"
      ref={heroRef}
      className="relative flex min-h-[100svh] flex-col justify-between overflow-x-clip border-b border-[#F5F5F3]/14 bg-[#0A0A0A] pt-18 pb-0"
    >
      {/* Fine architectural grid lines */}
      <div
        aria-hidden="true"
        className="editorial-grid pointer-events-none absolute inset-0 opacity-90"
      />

      {/* Vertical editorial margin hairlines matching container rhythm */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 left-1/2 hidden w-full max-w-[1440px] -translate-x-1/2 px-12 lg:block"
      >
        <div className="h-full w-full border-x border-[#F5F5F3]/[0.07]" />
      </div>

      {/* Main hero centerpiece */}
      <div className="relative z-10 mx-auto flex w-full max-w-[1440px] flex-1 flex-col justify-center px-5 sm:px-8 lg:px-12 py-5 lg:py-6">
        {/* Quiet top editorial line (no pills, no dots, no code syntax) */}
        <div className="mb-5 flex flex-wrap items-center justify-between gap-4 border-b border-[#F5F5F3]/14 pb-3 text-[12px] tracking-[0.04em] text-[#A3A3A0]">
          <p className="font-medium text-[#E5E5E0]">{PORTFOLIO_CONTENT.identity.role}</p>
          <p className="hidden sm:block">{PORTFOLIO_CONTENT.identity.location}</p>
        </div>

        {/* SIGNATURE INTERACTION: Giant kinetic reactive display typography shrinking into nav on scroll */}
        <div
          ref={nameStageRef}
          data-testid="hero-kinetic-stage"
          data-cursor="MOVE"
          style={{
            transform: `translate3d(0, ${morph.heroNameTranslateY}px, 0) scale(${morph.heroNameScale})`,
            opacity: morph.heroNameOpacity,
            transformOrigin: 'left top',
          }}
          className="relative select-none py-2 will-change-transform touch-pan-y"
        >
          <h1
            className="font-display font-black uppercase leading-[0.86] tracking-[-0.045em] text-[#F5F5F3]"
            style={{ fontSize: 'clamp(2.45rem, 10.2vw, 9.2rem)' }}
            aria-label={PORTFOLIO_CONTENT.identity.fullName}
          >
            {lines.map((line, lineIdx) => (
              <span
                key={line}
                aria-hidden="true"
                className="block whitespace-nowrap"
              >
                {line.split('').map((char, charIdx) => {
                  const idx = runningIndex++;
                  if (char === ' ') {
                    return (
                      <span
                        key={`${lineIdx}-${charIdx}`}
                        className="inline-block w-[0.26em]"
                      >
                        &nbsp;
                      </span>
                    );
                  }
                  return (
                    <span
                      key={`${lineIdx}-${charIdx}`}
                      ref={(node) => {
                        glyphRefs.current[idx] = node;
                      }}
                      className="inline-block origin-center will-change-transform"
                    >
                      {char}
                    </span>
                  );
                })}
              </span>
            ))}
          </h1>
        </div>

        {/* Editorial lead + primary CTA row */}
        <div className="mt-6 grid grid-cols-1 gap-6 border-t border-[#F5F5F3]/14 pt-6 lg:mt-8 lg:grid-cols-12 lg:items-end">
          <p className="max-w-[54ch] text-[15px] leading-[1.64] text-[#C8C8C4] sm:text-[16px] lg:col-span-6">
            {PORTFOLIO_CONTENT.hero.lead}
          </p>

          <div className="flex flex-wrap items-center gap-4 lg:col-span-6 lg:justify-end">
            <MagneticButton
              onClick={onOpenInquiry}
              reducedMotion={reducedMotion}
              cursorLabel="SEND"
              className="h-12 bg-[#F5F5F3] px-7 text-[13px] font-bold tracking-[0.02em] text-[#0A0A0A] hover:bg-[#FFFFFF]"
            >
              <span>{PORTFOLIO_CONTENT.hero.primaryCta}</span>
              <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
            </MagneticButton>

            <MagneticButton
              href="#work"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('#work');
              }}
              reducedMotion={reducedMotion}
              cursorLabel="VIEW"
              className="h-12 border border-[#F5F5F3]/30 bg-transparent px-7 text-[13px] font-semibold tracking-[0.02em] text-[#F5F5F3] hover:border-[#F5F5F3] hover:bg-[#F5F5F3]/10"
            >
              {PORTFOLIO_CONTENT.hero.secondaryCta}
            </MagneticButton>
          </div>
        </div>

        {/* Frosted-ice interactive quick-brief bar with animated ice-fisherman camp */}
        <div className="mt-6 max-w-[760px]">
          <FrostGlassBar onSubmitDraft={onSubmitQuickDraft} />
        </div>
      </div>

      {/* Organic snowdrift cap with waving snowman perched above the KPI strip */}
      <div className="relative z-20 -mb-[1px] mt-10 sm:mt-8">
        <SnowLedge variant="snowman" />
      </div>

      {/* Full-width bottom strip of quantitative practice markers (separate from hero column) */}
      <div className="relative z-10 border-t border-[#F5F5F3]/18 bg-[#0A0A0A]/92">
        <div className="mx-auto grid w-full max-w-[1440px] grid-cols-2 divide-x divide-y divide-[#F5F5F3]/12 lg:grid-cols-4 lg:divide-y-0">
          {PORTFOLIO_CONTENT.hero.metrics.map((metric) => (
            <div
              key={metric.label}
              className="flex flex-col justify-between gap-2 px-5 py-5 sm:px-8 lg:px-10 lg:py-7"
            >
              <span className="font-display text-2xl font-extrabold tracking-[-0.03em] text-[#F5F5F3] tabular-nums sm:text-3xl">
                {metric.value}
              </span>
              <div>
                <p className="text-[12px] font-semibold text-[#E5E5E0]">{metric.label}</p>
                <p className="mt-0.5 text-[12px] text-[#8E8E8A]">{metric.context}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
