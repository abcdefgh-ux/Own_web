import { useEffect, useRef, useState } from 'react';
import { formatRolledMetric } from '../utils/awwwardsMath';

interface RollingMetricProps {
  value: string;
  reducedMotion?: boolean;
  delayMs?: number;
  className?: string;
}

export function RollingMetric({
  value,
  reducedMotion = false,
  delayMs = 0,
  className = '',
}: RollingMetricProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const [display, setDisplay] = useState(reducedMotion ? value : formatRolledMetric(value, 0));

  useEffect(() => {
    if (reducedMotion || !ref.current) {
      setDisplay(value);
      return;
    }

    let rafId = 0;
    let started = false;
    let timeoutId = 0;

    const runAnimation = () => {
      if (started) return;
      started = true;
      timeoutId = window.setTimeout(() => {
        const start = performance.now();
        const duration = 1250;
        const step = (now: number) => {
          const p = Math.min(1, (now - start) / duration);
          setDisplay(formatRolledMetric(value, p));
          if (p < 1) {
            rafId = requestAnimationFrame(step);
          } else {
            setDisplay(value);
          }
        };
        rafId = requestAnimationFrame(step);
      }, delayMs);
    };

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          runAnimation();
          observer.disconnect();
        }
      },
      { threshold: 0.2 }
    );

    observer.observe(ref.current);
    return () => {
      observer.disconnect();
      window.clearTimeout(timeoutId);
      cancelAnimationFrame(rafId);
    };
  }, [value, reducedMotion, delayMs]);

  return (
    <span ref={ref} className={`tabular-nums ${className}`}>
      {display}
    </span>
  );
}
