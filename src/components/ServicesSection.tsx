import { useEffect, useRef, useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { PORTFOLIO_CONTENT } from '../content/portfolio';
import { LiquidGlassCard } from './LiquidGlassCard';

interface ServicesSectionProps {
  reducedMotion?: boolean;
}

export function ServicesSection({ reducedMotion = false }: ServicesSectionProps) {
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);
  const previewRef = useRef<HTMLDivElement>(null);
  const targetPos = useRef({ x: 0, y: 0 });
  const currentPos = useRef({ x: 0, y: 0 });
  const lastX = useRef(0);
  const tiltRef = useRef(0);

  const images = [
    ...PORTFOLIO_CONTENT.work.items.map((w) => w.image),
    PORTFOLIO_CONTENT.about.portrait,
  ];

  useEffect(() => {
    if (reducedMotion) return;
    if (typeof window === 'undefined' || !window.matchMedia('(pointer: fine)').matches) return;

    let rafId = 0;
    const tick = () => {
      currentPos.current.x += (targetPos.current.x - currentPos.current.x) * 0.14;
      currentPos.current.y += (targetPos.current.y - currentPos.current.y) * 0.14;

      const velX = targetPos.current.x - lastX.current;
      lastX.current = targetPos.current.x;
      const targetTilt = Math.max(-7, Math.min(7, velX * 0.15));
      tiltRef.current += (targetTilt - tiltRef.current) * 0.16;

      if (previewRef.current) {
        previewRef.current.style.transform = `translate3d(${currentPos.current.x.toFixed(1)}px, ${currentPos.current.y.toFixed(1)}px, 0) translate(-50%, -115%) rotate(${tiltRef.current.toFixed(2)}deg)`;
      }
      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [reducedMotion]);

  const handleGridMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== 'mouse' || reducedMotion) return;
    targetPos.current = { x: e.clientX, y: e.clientY };
    if (hoveredIdx === null) {
      currentPos.current = { x: e.clientX, y: e.clientY };
    }
  };

  return (
    <section
      id="services"
      className="relative py-20 lg:py-28"
    >
      {/* Floating desktop liquid-glass image preview lens */}
      {!reducedMotion && (
        <div
          ref={previewRef}
          aria-hidden="true"
          className={`liquid-glass-strong pointer-events-none fixed left-0 top-0 z-30 hidden h-[190px] w-[260px] overflow-hidden rounded-[24px] p-2 transition-opacity duration-300 lg:block will-change-transform ${
            hoveredIdx !== null ? 'opacity-100' : 'opacity-0'
          }`}
        >
          <div className="relative h-full w-full overflow-hidden rounded-[18px]">
            {images.map((src, idx) => (
              <img
                key={`${src}-${idx}`}
                src={src}
                alt=""
                loading="lazy"
                decoding="async"
                className={`absolute inset-0 h-full w-full object-cover grayscale contrast-[1.12] transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                  hoveredIdx === idx ? 'opacity-100 scale-100' : 'opacity-0 scale-110'
                }`}
              />
            ))}
          </div>
        </div>
      )}

      <div className="mx-auto w-full max-w-[1320px] px-5 sm:px-8 lg:px-12">
        <div className="mb-10 flex items-center justify-between gap-4">
          <h2 className="font-display text-3xl font-black tracking-[-0.04em] text-white sm:text-5xl">
            Focus
          </h2>
          <span className="liquid-glass-pill inline-flex items-center rounded-full px-4 py-1.5 text-[11px] font-semibold tracking-[0.04em] text-white/70">
            06 Disciplines
          </span>
        </div>

        {/* Focused grid of 6 liquid-glass capability droplets */}
        <div
          onPointerMove={handleGridMove}
          onPointerLeave={() => setHoveredIdx(null)}
          className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 lg:gap-5"
        >
          {PORTFOLIO_CONTENT.services.items.map((service, idx) => (
            <div
              key={service.id}
              onPointerEnter={(e) => {
                if (e.pointerType === 'mouse') {
                  setHoveredIdx(idx);
                  targetPos.current = { x: e.clientX, y: e.clientY };
                }
              }}
            >
              <LiquidGlassCard
                tiltMaxDeg={7}
                reducedMotion={reducedMotion}
                cursorLabel={service.index}
                className="flex h-full min-h-[175px] flex-col justify-between rounded-[28px] p-6 sm:p-7"
              >
                <div className="flex items-center justify-between">
                  <span className="font-display text-xs font-bold tabular-nums text-white/45">
                    {service.index}
                  </span>
                  <ArrowUpRight
                    className="h-4 w-4 text-white/35 transition-all duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-white"
                    aria-hidden="true"
                  />
                </div>

                <div className="mt-8">
                  <h3 className="font-display text-xl font-bold tracking-[-0.025em] text-white sm:text-[1.35rem]">
                    {service.title}
                  </h3>
                  <p className="mt-2 line-clamp-2 text-[13px] leading-[1.55] text-white/58">
                    {service.shortDesc}
                  </p>
                </div>
              </LiquidGlassCard>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
