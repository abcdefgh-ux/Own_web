import { useRef, useState, type ReactNode } from 'react';

interface LiquidGlassCardProps {
  children: ReactNode;
  className?: string;
  inverted?: boolean;
  tiltMaxDeg?: number;
  reducedMotion?: boolean;
  enableRipple?: boolean;
  cursorLabel?: string;
  onClick?: () => void;
}

interface ClickRipple {
  id: number;
  x: number;
  y: number;
}

/**
 * Reusable curved iOS 26 Liquid Glass container with zero-lag specular sheen
 * and water-drop ripple burst on click.
 */
export function LiquidGlassCard({
  children,
  className = '',
  inverted = false,
  reducedMotion = false,
  enableRipple = true,
  cursorLabel,
  onClick,
}: LiquidGlassCardProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [ripples, setRipples] = useState<ClickRipple[]>([]);
  const nextRippleId = useRef(0);

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (reducedMotion || !enableRipple || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const id = ++nextRippleId.current;
    setRipples((prev) => [...prev.slice(-3), { id, x: e.clientX - rect.left, y: e.clientY - rect.top }]);
    window.setTimeout(() => {
      setRipples((prev) => prev.filter((r) => r.id !== id));
    }, 900);
  };

  return (
    <div
      ref={ref}
      onPointerDown={handlePointerDown}
      onClick={onClick}
      data-cursor={cursorLabel}
      className={`group liquid-interactive liquid-rim-glint relative overflow-hidden ${
        inverted ? 'liquid-glass-inverted' : 'liquid-glass'
      } ${className}`}
    >

      {/* Expanding water-drop click ripples */}
      {ripples.map((rp) => (
        <span
          key={rp.id}
          aria-hidden="true"
          style={{ left: rp.x, top: rp.y }}
          className={`pointer-events-none absolute h-24 w-24 rounded-full border anim-ripple-ring ${
            inverted ? 'border-[#0E5CAD]/35' : 'border-[#7DD3FC]/55'
          }`}
        />
      ))}

      {children}
    </div>
  );
}
