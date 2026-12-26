import { useEffect, useRef, useState } from 'react';

interface CustomCursorProps {
  reducedMotion: boolean;
}

export function CustomCursor({ reducedMotion }: CustomCursorProps) {
  const ringRef = useRef<HTMLDivElement>(null);
  const dotRef = useRef<HTMLDivElement>(null);
  const [enabled, setEnabled] = useState(false);
  const [visible, setVisible] = useState(false);
  const [label, setLabel] = useState('');
  const [inverted, setInverted] = useState(false);

  useEffect(() => {
    if (reducedMotion || typeof window === 'undefined' || !window.matchMedia) {
      setEnabled(false);
      document.body.classList.remove('has-custom-cursor');
      return;
    }

    const desktopFine = window.matchMedia('(pointer: fine) and (min-width: 1024px)');
    const sync = () => {
      const ok = desktopFine.matches;
      setEnabled(ok);
      document.body.classList.toggle('has-custom-cursor', ok);
    };
    sync();
    desktopFine.addEventListener('change', sync);

    return () => {
      desktopFine.removeEventListener('change', sync);
      document.body.classList.remove('has-custom-cursor');
    };
  }, [reducedMotion]);

  useEffect(() => {
    if (!enabled) return;

    const target = { x: -100, y: -100 };
    const current = { x: -100, y: -100 };
    let rafId = 0;

    const onMove = (event: PointerEvent) => {
      if (event.pointerType !== 'mouse') return;
      target.x = event.clientX;
      target.y = event.clientY;
      setVisible(true);

      const el = event.target as HTMLElement | null;
      const cursorTarget = el?.closest('[data-cursor]') as HTMLElement | null;
      const nextLabel = cursorTarget?.dataset.cursor ?? '';
      setLabel((prev) => (prev === nextLabel ? prev : nextLabel));

      const isOverInverted = Boolean(el?.closest('.surface-inverted'));
      setInverted((prev) => (prev === isOverInverted ? prev : isOverInverted));
    };

    const onLeave = () => {
      setVisible(false);
      setLabel('');
    };

    const render = () => {
      current.x += (target.x - current.x) * 0.18;
      current.y += (target.y - current.y) * 0.18;

      if (ringRef.current) {
        ringRef.current.style.transform = `translate3d(${current.x}px, ${current.y}px, 0) translate(-50%, -50%)`;
      }
      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${target.x}px, ${target.y}px, 0) translate(-50%, -50%)`;
      }
      rafId = requestAnimationFrame(render);
    };

    window.addEventListener('pointermove', onMove, { passive: true });
    document.addEventListener('pointerleave', onLeave);
    rafId = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('pointermove', onMove);
      document.removeEventListener('pointerleave', onLeave);
    };
  }, [enabled]);

  if (!enabled) return null;

  const isActive = Boolean(label);
  const ringBg = inverted
    ? isActive
      ? 'bg-[#0A0A0A] text-[#F5F5F3] border-[#0A0A0A]'
      : 'bg-transparent border-[#0A0A0A]/60'
    : isActive
      ? 'bg-[#F5F5F3] text-[#0A0A0A] border-[#F5F5F3]'
      : 'bg-transparent border-[#F5F5F3]/55';

  const dotColor = inverted ? 'bg-[#0A0A0A]' : 'bg-[#F5F5F3]';

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-[70] hidden lg:block">
      <div
        ref={ringRef}
        className={`fixed left-0 top-0 flex items-center justify-center rounded-full border transition-[width,height,opacity,background-color,border-color] duration-200 ease-out will-change-transform ${ringBg} ${
          visible ? 'opacity-100' : 'opacity-0'
        } ${isActive ? 'h-16 w-16' : 'h-8 w-8'}`}
      >
        {label && (
          <span className="font-display text-[10px] font-bold tracking-[0.14em] uppercase">
            {label}
          </span>
        )}
      </div>
      <div
        ref={dotRef}
        className={`fixed left-0 top-0 h-1.5 w-1.5 rounded-full transition-opacity duration-150 will-change-transform ${dotColor} ${
          visible && !isActive ? 'opacity-100' : 'opacity-0'
        }`}
      />
    </div>
  );
}
