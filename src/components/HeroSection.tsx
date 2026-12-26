import { useEffect, useMemo, useRef, useState } from 'react';
import { ArrowDownRight, ArrowUpRight } from 'lucide-react';
import { PORTFOLIO_CONTENT } from '../content/portfolio';
import {
  computeGlyphDisplacement,
  computeHeroMorphState,
  type GlyphTransform,
} from '../utils/portfolioMath';
import { RollingMetric } from './RollingMetric';
import { LiquidGlassCard } from './LiquidGlassCard';

interface HeroSectionProps {
  heroScrollProgress: number;
  reducedMotion: boolean;
  onNavigate: (href: string) => void;
  onOpenInquiry: () => void;
}

export function HeroSection({
  heroScrollProgress,
  reducedMotion,
  onNavigate,
  onOpenInquiry,
}: HeroSectionProps) {
  const nameStageRef = useRef<HTMLDivElement>(null);
  const glyphRefs = useRef<Array<HTMLSpanElement | null>>([]);
  const [pointer, setPointer] = useState<{ x: number; y: number } | null>(null);
  const [lensPos, setLensPos] = useState<{ x: number; y: number } | null>(null);
  const targetLensRef = useRef<{ x: number; y: number } | null>(null);
  const smoothLensRef = useRef<{ x: number; y: number }>({ x: 0, y: 0 });
  const [glyphTransforms, setGlyphTransforms] = useState<GlyphTransform[]>([]);

  const morph = computeHeroMorphState(heroScrollProgress);
  const showLens = Boolean(lensPos && !reducedMotion && heroScrollProgress < 0.14);

  const nameTokens = useMemo(() => {
    const first = Array.from(PORTFOLIO_CONTENT.identity.firstLineName);
    const second = Array.from(PORTFOLIO_CONTENT.identity.secondLineName);
    return { first, second };
  }, []);

  const totalGlyphs = nameTokens.first.length + nameTokens.second.length;

  // Hide lens immediately once user scrolls down
  useEffect(() => {
    if (heroScrollProgress >= 0.14 && lensPos !== null) {
      setPointer(null);
      setLensPos(null);
      targetLensRef.current = null;
    }
  }, [heroScrollProgress, lensPos]);

  // Smooth spring-damped water-droplet magnifying lens inside the name stage only
  useEffect(() => {
    if (reducedMotion) return;
    let rafId = 0;

    const tick = () => {
      const target = targetLensRef.current;
      if (target) {
        smoothLensRef.current.x += (target.x - smoothLensRef.current.x) * 0.18;
        smoothLensRef.current.y += (target.y - smoothLensRef.current.y) * 0.18;
        setLensPos({ x: smoothLensRef.current.x, y: smoothLensRef.current.y });
      }
      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [reducedMotion]);

  // Elastic wave/ripple displacement per letter
  useEffect(() => {
    if (reducedMotion || !pointer) {
      setGlyphTransforms([]);
      return;
    }

    const next: GlyphTransform[] = [];
    for (let i = 0; i < totalGlyphs; i++) {
      const el = glyphRefs.current[i];
      if (!el) {
        next.push({ translateX: 0, translateY: 0, skewX: 0, scaleY: 1, scaleX: 1 });
        continue;
      }
      const rect = el.getBoundingClientRect();
      const d = computeGlyphDisplacement(
        { x: rect.left + rect.width / 2, y: rect.top + rect.height / 2 },
        pointer,
        { radius: 240, maxTranslateX: 28, maxTranslateY: 32, maxSkew: 14, maxScaleY: 0.3, reducedMotion: false }
      );
      next.push(d);
    }
    setGlyphTransforms(next);
  }, [pointer, reducedMotion, totalGlyphs]);

  const handleStageMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (reducedMotion || heroScrollProgress >= 0.14) return;
    const rect = nameStageRef.current?.getBoundingClientRect();
    setPointer({ x: e.clientX, y: e.clientY });

    if (rect) {
      const local = { x: e.clientX - rect.left, y: e.clientY - rect.top };
      if (!targetLensRef.current) {
        smoothLensRef.current = { ...local };
      }
      targetLensRef.current = local;
    }
  };

  const handleStageLeave = () => {
    setPointer(null);
    targetLensRef.current = null;
    setLensPos(null);
  };

  const focusedMetrics = PORTFOLIO_CONTENT.hero.metrics.slice(0, 3);
  let glyphCursor = 0;

  return (
    <section
      id="top"
      className="relative flex min-h-[100svh] flex-col justify-between overflow-hidden px-5 pt-24 pb-8 sm:px-8 lg:px-12"
    >
      {/* Ambient floating liquid-mercury spheres refracting visibly behind glass */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="anim-mercury-a absolute -left-24 top-[14%] h-[420px] w-[420px] bg-[radial-gradient(circle_at_35%_35%,rgba(255,255,255,0.22),rgba(120,120,128,0.08)_48%,transparent_72%)] blur-3xl sm:h-[540px] sm:w-[540px]" />
        <div className="anim-mercury-b absolute -right-28 top-[24%] h-[440px] w-[440px] bg-[radial-gradient(circle_at_60%_40%,rgba(235,235,240,0.18),rgba(90,90,98,0.06)_50%,transparent_72%)] blur-3xl sm:h-[580px] sm:w-[580px]" />
        <div className="anim-mercury-c absolute bottom-[6%] left-[32%] h-[320px] w-[320px] rounded-full bg-[radial-gradient(circle,rgba(255,255,255,0.14),transparent_68%)] blur-3xl" />
      </div>

      {/* Center monumental stage */}
      <div className="relative z-10 mx-auto flex w-full max-w-[1360px] flex-1 flex-col items-center justify-center text-center">
        {/* Role pill */}
        <div
          className="animate-hero-fade liquid-glass-pill mb-7 inline-flex items-center rounded-full px-5 py-2 text-[12px] font-semibold tracking-[0.04em] text-[#E4E4E8] sm:mb-8 sm:text-[13px]"
          style={{ animationDelay: '0.06s' }}
        >
          {PORTFOLIO_CONTENT.identity.role}
        </div>

        {/* Giant kinetic ripple typography + confined iOS liquid water droplet lens */}
        <div
          ref={nameStageRef}
          onPointerMove={handleStageMove}
          onPointerLeave={handleStageLeave}
          data-testid="hero-kinetic-name"
          data-cursor="MOVE"
          style={{
            opacity: morph.heroNameOpacity,
            transform: `translate3d(0, ${morph.heroNameTranslateY}px, 0) scale(${morph.heroNameScale})`,
          }}
          className="relative w-full select-none py-2 transition-none will-change-transform"
        >
          {/* Floating iOS magnifying glass water droplet lens (confined strictly to name box) */}
          {showLens && lensPos && (
            <div
              aria-hidden="true"
              style={{
                transform: `translate3d(${lensPos.x.toFixed(1)}px, ${lensPos.y.toFixed(1)}px, 0) translate(-50%, -50%)`,
              }}
              className="pointer-events-none absolute left-0 top-0 z-20 hidden h-36 w-36 rounded-full bg-white mix-blend-difference shadow-[0_0_40px_rgba(255,255,255,0.35)] lg:block will-change-transform"
            />
          )}

          <h1
            className="font-display font-black uppercase leading-[0.86] tracking-[-0.045em] text-[#F4F4F2]"
            style={{ fontSize: 'clamp(3.15rem, 12.2vw, 10.6rem)' }}
          >
            {/* Line 1: SHAYAN ALI */}
            <span className="block overflow-hidden py-[0.04em]">
              <span className="animate-hero-rise inline-block" style={{ animationDelay: '0.12s' }}>
                {nameTokens.first.map((char, idx) => {
                  const i = glyphCursor++;
                  const t = glyphTransforms[i];
                  return (
                    <span
                      key={`f-${idx}`}
                      ref={(el) => {
                        glyphRefs.current[i] = el;
                      }}
                      style={{
                        transform: t
                          ? `translate3d(${t.translateX.toFixed(1)}px, ${t.translateY.toFixed(1)}px, 0) skewX(${t.skewX.toFixed(1)}deg) scale(${t.scaleX.toFixed(3)}, ${t.scaleY.toFixed(3)})`
                          : 'none',
                      }}
                      className="inline-block transition-transform duration-150 ease-out will-change-transform"
                    >
                      {char === ' ' ? '\u00A0' : char}
                    </span>
                  );
                })}
              </span>
            </span>

            {/* Line 2: ZAFAR */}
            <span className="block overflow-hidden py-[0.04em]">
              <span className="animate-hero-rise inline-block" style={{ animationDelay: '0.24s' }}>
                {nameTokens.second.map((char, idx) => {
                  const i = glyphCursor++;
                  const t = glyphTransforms[i];
                  return (
                    <span
                      key={`s-${idx}`}
                      ref={(el) => {
                        glyphRefs.current[i] = el;
                      }}
                      style={{
                        transform: t
                          ? `translate3d(${t.translateX.toFixed(1)}px, ${t.translateY.toFixed(1)}px, 0) skewX(${t.skewX.toFixed(1)}deg) scale(${t.scaleX.toFixed(3)}, ${t.scaleY.toFixed(3)})`
                          : 'none',
                      }}
                      className="inline-block text-white/95 transition-transform duration-150 ease-out will-change-transform"
                    >
                      {char === ' ' ? '\u00A0' : char}
                    </span>
                  );
                })}
              </span>
            </span>
          </h1>
        </div>

        {/* Focused dual-action liquid-glass capsule dock */}
        <div
          className="animate-hero-fade liquid-glass-pill mt-9 inline-flex w-full max-w-[290px] flex-col items-stretch justify-center gap-1.5 rounded-[28px] p-1.5 sm:mt-11 sm:w-auto sm:max-w-none sm:flex-row sm:items-center sm:gap-2 sm:rounded-full sm:p-2"
          style={{ animationDelay: '0.38s' }}
        >
          <button
            type="button"
            onClick={onOpenInquiry}
            data-cursor="BRIEF"
            className="liquid-glass-white inline-flex h-12 items-center justify-center gap-2 rounded-full px-7 text-[13px] font-bold transition-transform duration-300 hover:scale-[1.03] active:scale-[0.98]"
          >
            <span>Start a Project</span>
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </button>

          <a
            href="#work"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('#work');
            }}
            data-cursor="WORK"
            className="inline-flex h-11 items-center justify-center gap-2 rounded-full px-7 text-[13px] font-semibold text-white/90 transition-colors hover:bg-white/10 hover:text-white sm:h-12"
          >
            <span>Selected Work</span>
            <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
          </a>
        </div>
      </div>

      {/* Bottom buoyant glass KPI droplets — ultra clean, zero extra paragraphs */}
      <div
        className="animate-hero-fade relative z-10 mx-auto mt-10 grid w-full max-w-[880px] grid-cols-3 gap-3 sm:mt-12 sm:gap-5"
        style={{ animationDelay: '0.5s' }}
      >
        {focusedMetrics.map((metric, idx) => (
          <div
            key={metric.label}
            className={
              reducedMotion
                ? ''
                : idx === 0
                  ? 'anim-buoyant-1'
                  : idx === 1
                    ? 'anim-buoyant-2'
                    : 'anim-buoyant-3'
            }
          >
            <LiquidGlassCard
              tiltMaxDeg={8}
              reducedMotion={reducedMotion}
              className="flex flex-col items-center justify-center rounded-[24px] px-3 py-4 text-center sm:rounded-[28px] sm:px-6 sm:py-5"
            >
              <RollingMetric
                value={metric.value}
                reducedMotion={reducedMotion}
                className="font-display text-2xl font-black tracking-[-0.04em] text-white tabular-nums sm:text-4xl"
              />
              <span className="mt-1 text-[10px] font-medium tracking-[0.02em] text-white/60 sm:text-[12px]">
                {metric.label}
              </span>
            </LiquidGlassCard>
          </div>
        ))}
      </div>
    </section>
  );
}
