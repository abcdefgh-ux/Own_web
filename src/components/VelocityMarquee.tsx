import { useEffect, useRef } from 'react';
import { computeScrollSkew } from '../utils/awwwardsMath';

interface VelocityMarqueeProps {
  items: string[];
  direction?: 'left' | 'right';
  variant?: 'default' | 'compact' | 'dual';
  inverted?: boolean;
  reducedMotion?: boolean;
}

export function VelocityMarquee({
  items,
  direction = 'left',
  variant = 'default',
  inverted = false,
  reducedMotion = false,
}: VelocityMarqueeProps) {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (reducedMotion || !containerRef.current) return;

    let lastY = window.scrollY;
    let lastTime = performance.now();
    let currentSkew = 0;
    let targetSkew = 0;
    let rafId = 0;

    const onScroll = () => {
      const now = performance.now();
      const dt = Math.max(8, now - lastTime);
      const velocity = ((window.scrollY - lastY) / dt) * 1000;
      lastY = window.scrollY;
      lastTime = now;
      targetSkew = computeScrollSkew(velocity, 0.005, 6);
    };

    const tick = () => {
      targetSkew *= 0.92;
      currentSkew += (targetSkew - currentSkew) * 0.16;
      if (containerRef.current) {
        containerRef.current.style.transform = `skewX(${currentSkew.toFixed(2)}deg)`;
      }
      rafId = requestAnimationFrame(tick);
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    rafId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', onScroll);
    };
  }, [reducedMotion]);

  const solidColor = inverted ? 'text-[#0A0A0A]' : 'text-white/90';
  const strokeClass = inverted ? 'text-stroke-ink' : 'text-stroke-paper';

  const renderRow = (rowItems: string[], dir: 'left' | 'right', rowKey: string, outlineFirst = false) => {
    const repeated = [...rowItems, ...rowItems, ...rowItems, ...rowItems];
    const animClass = dir === 'left' ? 'marquee-track-left' : 'marquee-track-right';

    return (
      <div
        key={rowKey}
        className={`flex w-max items-center ${animClass} will-change-transform`}
      >
        {repeated.map((item, idx) => {
          const isOutlined = outlineFirst ? idx % 2 === 0 : idx % 2 === 1;
          return (
            <span
              key={`${rowKey}-${item}-${idx}`}
              className={`inline-flex items-center whitespace-nowrap font-display font-black uppercase tracking-[-0.035em] ${
                variant === 'compact'
                  ? 'px-5 text-sm'
                  : 'px-6 text-[clamp(1.7rem,4.2vw,3.6rem)] sm:px-9'
              }`}
            >
              <span className={isOutlined ? strokeClass : solidColor}>{item}</span>
              <span
                aria-hidden="true"
                className={`ml-6 h-2 w-2 rounded-full sm:ml-9 ${
                  inverted ? 'bg-[#0A0A0A]/25' : 'bg-white/30'
                }`}
              />
            </span>
          );
        })}
      </div>
    );
  };

  return (
    <div
      aria-hidden="true"
      className={`overflow-hidden border-y ${
        inverted
          ? 'border-[#0A0A0A]/10 bg-white/40 backdrop-blur-md'
          : 'border-white/10 bg-white/[0.03] backdrop-blur-md'
      } ${variant === 'compact' ? 'py-3' : 'py-5 sm:py-6'}`}
    >
      <div ref={containerRef} className="flex flex-col gap-2 will-change-transform">
        {renderRow(items, direction, 'row-1', false)}
        {variant === 'dual' &&
          renderRow([...items].reverse(), direction === 'left' ? 'right' : 'left', 'row-2', true)}
      </div>
    </div>
  );
}
