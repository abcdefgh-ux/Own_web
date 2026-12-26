import { useEffect, useRef, useState } from 'react';

interface CustomCursorProps {
  reducedMotion: boolean;
}

export function CustomCursor({ reducedMotion }: CustomCursorProps) {
  const cursorRef = useRef<HTMLDivElement>(null);
  const posRef = useRef({ x: -100, y: -100 });
  const [enabled, setEnabled] = useState(false);
  const [visible, setVisible] = useState(false);
  const [interactive, setInteractive] = useState(false);
  const [pressed, setPressed] = useState(false);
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

    const updateStateFromElement = (el: HTMLElement | null) => {
      const isInteractive = Boolean(
        el?.closest('a, button, [role="button"], input, textarea, [data-cursor]')
      );
      setInteractive((prev) => (prev === isInteractive ? prev : isInteractive));
      const isOverInverted = Boolean(el?.closest('.surface-inverted'));
      setInverted((prev) => (prev === isOverInverted ? prev : isOverInverted));
    };

    const onMove = (event: PointerEvent) => {
      if (event.pointerType !== 'mouse') return;
      posRef.current.x = event.clientX;
      posRef.current.y = event.clientY;
      if (cursorRef.current) {
        cursorRef.current.style.transform = `translate3d(${event.clientX}px, ${event.clientY}px, 0)`;
      }
      setVisible(true);
      updateStateFromElement(event.target as HTMLElement | null);
    };

    const onDown = (event: PointerEvent) => {
      if (event.pointerType === 'mouse') setPressed(true);
    };

    const onUp = () => setPressed(false);
    const onLeave = () => {
      setVisible(false);
      setPressed(false);
    };

    const onScroll = () => {
      if (posRef.current.x < 0 || posRef.current.y < 0) return;
      const el = document.elementFromPoint(posRef.current.x, posRef.current.y) as HTMLElement | null;
      updateStateFromElement(el);
    };

    window.addEventListener('pointermove', onMove, { passive: true });
    window.addEventListener('pointerdown', onDown, { passive: true });
    window.addEventListener('pointerup', onUp, { passive: true });
    window.addEventListener('scroll', onScroll, { passive: true });
    document.addEventListener('pointerleave', onLeave);

    return () => {
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerdown', onDown);
      window.removeEventListener('pointerup', onUp);
      window.removeEventListener('scroll', onScroll);
      document.removeEventListener('pointerleave', onLeave);
    };
  }, [enabled]);

  if (!enabled) return null;

  const fill = inverted ? '#050506' : '#FFFFFF';
  const stroke = inverted ? '#FFFFFF' : '#050506';
  const scale = pressed ? 0.86 : interactive ? 1.12 : 1;

  return (
    <div
      ref={cursorRef}
      aria-hidden="true"
      className={`pointer-events-none fixed left-0 top-0 z-[95] hidden will-change-transform lg:block ${
        visible ? 'opacity-100' : 'opacity-0'
      }`}
      style={{ transform: 'translate3d(-100px, -100px, 0)' }}
    >
      <svg
        width="20"
        height="22"
        viewBox="0 0 20 22"
        fill="none"
        style={{
          transform: `translate(-2px, -2px) scale(${scale})`,
          transformOrigin: '2px 2px',
        }}
        className="block transition-transform duration-75 ease-out drop-shadow-[0_1px_2px_rgba(0,0,0,0.45)]"
      >
        <path
          d="M2.5 2L17.5 11.2L10.3 12.6L7.4 19.5L2.5 2Z"
          fill={fill}
          stroke={stroke}
          strokeWidth="1.25"
          strokeLinejoin="miter"
        />
      </svg>
    </div>
  );
}
