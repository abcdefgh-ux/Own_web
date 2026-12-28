import { useMemo } from 'react';
import { ArrowDownRight, ArrowUpRight } from 'lucide-react';
import { PORTFOLIO_CONTENT } from '../content/portfolio';
import { computeHeroMorphState } from '../utils/portfolioMath';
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
  const morph = computeHeroMorphState(heroScrollProgress);

  const nameLines = useMemo(
    () => ({
      first: PORTFOLIO_CONTENT.identity.firstLineName,
      second: PORTFOLIO_CONTENT.identity.secondLineName,
    }),
    []
  );

  const focusedMetrics = PORTFOLIO_CONTENT.hero.metrics.slice(0, 3);

  return (
    <section
      id="top"
      className="relative flex min-h-[100svh] flex-col justify-between overflow-hidden px-5 pt-24 pb-8 sm:px-8 lg:px-12"
    >
      {/* Ambient refreshing 3-colour blue glow spheres refracting behind glass */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="anim-mercury-a absolute -left-24 top-[10%] h-[420px] w-[420px] rounded-full bg-[radial-gradient(circle_at_35%_35%,rgba(56,189,248,0.34),rgba(14,92,173,0.14)_52%,transparent_74%)] blur-2xl sm:h-[520px] sm:w-[520px]" />
        <div className="anim-mercury-b absolute -right-28 top-[20%] h-[440px] w-[440px] rounded-full bg-[radial-gradient(circle_at_60%_40%,rgba(125,211,252,0.28),rgba(2,132,199,0.1)_54%,transparent_74%)] blur-2xl sm:h-[540px] sm:w-[540px]" />
        <div className="anim-mercury-c absolute bottom-[6%] left-[32%] h-[320px] w-[320px] rounded-full bg-[radial-gradient(circle,rgba(224,242,254,0.22),transparent_70%)] blur-2xl" />
      </div>

      {/* Center monumental stage */}
      <div className="relative z-10 mx-auto flex w-full max-w-[1360px] flex-1 flex-col items-center justify-center text-center">
        {/* Role pill */}
        <div
          className="animate-hero-fade liquid-glass-pill mb-7 inline-flex items-center rounded-full px-5 py-2 text-[12px] font-semibold tracking-[0.04em] text-[#E0F2FE] sm:mb-8 sm:text-[13px]"
          style={{ animationDelay: '0.05s' }}
        >
          {PORTFOLIO_CONTENT.identity.role}
        </div>

        {/* Giant display typography (shrinks on scroll, zero cursor-move lag) */}
        <div
          data-testid="hero-kinetic-name"
          style={{
            opacity: morph.heroNameOpacity,
            transform: `translate3d(0, ${morph.heroNameTranslateY}px, 0) scale(${morph.heroNameScale})`,
          }}
          className="relative w-full select-none py-2 transition-none will-change-transform"
        >
          <h1
            className="font-display font-black uppercase leading-[0.86] tracking-[-0.045em] text-[#F4F9FD]"
            style={{ fontSize: 'clamp(3.15rem, 12.2vw, 10.6rem)' }}
          >
            {/* Line 1: SHAYAN ALI */}
            <span className="block overflow-hidden py-[0.04em]">
              <span className="animate-hero-rise inline-block" style={{ animationDelay: '0.1s' }}>
                {nameLines.first}
              </span>
            </span>

            {/* Line 2: ZAFAR */}
            <span className="block overflow-hidden py-[0.04em]">
              <span
                className="animate-hero-rise inline-block bg-gradient-to-r from-[#F4F9FD] via-[#BAE6FD] to-[#7DD3FC] bg-clip-text text-transparent"
                style={{ animationDelay: '0.2s' }}
              >
                {nameLines.second}
              </span>
            </span>
          </h1>
        </div>

        {/* Focused dual-action liquid-glass capsule dock */}
        <div
          className="animate-hero-fade liquid-glass-pill mt-9 inline-flex w-full max-w-[290px] flex-col items-stretch justify-center gap-1.5 rounded-[28px] p-1.5 sm:mt-11 sm:w-auto sm:max-w-none sm:flex-row sm:items-center sm:gap-2 sm:rounded-full sm:p-2"
          style={{ animationDelay: '0.3s' }}
        >
          <button
            type="button"
            onClick={onOpenInquiry}
            data-cursor="BRIEF"
            className="liquid-glass-white inline-flex h-12 items-center justify-center gap-2 rounded-full px-7 text-[13px] font-bold transition-transform duration-200 hover:scale-[1.03] active:scale-[0.98]"
          >
            <span>{PORTFOLIO_CONTENT.hero.primaryCta}</span>
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </button>

          <a
            href="#work"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('#work');
            }}
            data-cursor="WORK"
            className="inline-flex h-11 items-center justify-center gap-2 rounded-full px-7 text-[13px] font-semibold text-[#E0F2FE] transition-colors hover:bg-white/12 hover:text-white sm:h-12"
          >
            <span>{PORTFOLIO_CONTENT.hero.secondaryCta}</span>
            <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
          </a>
        </div>
      </div>

      {/* Bottom buoyant glass droplets — interesting general numbers (no fabricated stats) */}
      <div
        className="animate-hero-fade relative z-10 mx-auto mt-10 grid w-full max-w-[880px] grid-cols-1 gap-3 sm:mt-12 sm:grid-cols-3 sm:gap-5"
        style={{ animationDelay: '0.4s' }}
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
              tiltMaxDeg={0}
              reducedMotion={reducedMotion}
              className="flex flex-col items-center justify-center rounded-[24px] px-4 py-4 text-center sm:rounded-[28px] sm:px-6 sm:py-5"
            >
              <RollingMetric
                value={metric.value}
                reducedMotion={reducedMotion}
                className="font-display text-2xl font-black tracking-[-0.04em] text-[#F4F9FD] tabular-nums sm:text-4xl"
              />
              <span className="mt-1 text-[11px] font-semibold tracking-[0.02em] text-[#BAE6FD]/90 sm:text-[12px]">
                {metric.label}
              </span>
              <span className="mt-0.5 text-[10px] text-[#E0F2FE]/60 sm:text-[11px]">
                {metric.context}
              </span>
            </LiquidGlassCard>
          </div>
        ))}
      </div>
    </section>
  );
}
