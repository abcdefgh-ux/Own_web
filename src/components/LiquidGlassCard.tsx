import { useRef, useState, type ReactNode } from 'react';
import { computeTiltTransform } from '../utils/awwwardsMath';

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
 * Reusable curved iOS 26 Liquid Glass container with live pointer-tracking
 * specular sheen, subtle 3D elastic tilt, and water-drop ripple burst on click.
 */
export function LiquidGlassCard({
  children,
  className = '',
  inverted = false,
  tiltMaxDeg = 5.5,
  reducedMotion = false,
  enableRipple = true,
  cursorLabel,
  onClick,
}: LiquidGlassCardProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [tilt, setTilt] = useState({ rotateX: 0, rotateY: 0 });
  const [ripples, setRipples] = useState<ClickRipple[]>([]);
  const nextRippleId = useRef(0);

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    ref.current.style.setProperty('--mx', `${x.toFixed(1)}px`);
    ref.current.style.setProperty('--my', `${y.toFixed(1)}px`);

    if (!reducedMotion && e.pointerType === 'mouse' && tiltMaxDeg > 0) {
      const next = computeTiltTransform(x / rect.width, y / rect.height, tiltMaxDeg, false);
      setTilt({ rotateX: next.rotateX, rotateY: next.rotateY });
    }
  };

  const handlePointerLeave = () => {
    setTilt({ rotateX: 0, rotateY: 0 });
  };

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
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      onPointerDown={handlePointerDown}
      onClick={onClick}
      data-cursor={cursorLabel}
      style={{
        transform:
          reducedMotion || (tilt.rotateX === 0 && tilt.rotateY === 0)
            ? 'none'
            : `perspective(1000px) rotateX(${tilt.rotateX}deg) rotateY(${tilt.rotateY}deg)`,
      }}
      className={`group liquid-interactive liquid-rim-glint relative overflow-hidden transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] will-change-transform ${
        inverted ? 'liquid-glass-inverted' : 'liquid-glass'
      } ${className}`}
    >
      {/* Pointer-tracking liquid specular glare */}
      <span aria-hidden="true" className="liquid-sheen" />

      {/* Expanding water-drop click ripples */}
      {ripples.map((rp) => (
        <span
          key={rp.id}
          aria-hidden="true"
          style={{ left: rp.x, top: rp.y }}
          className={`pointer-events-none absolute h-24 w-24 rounded-full border anim-ripple-ring ${
            inverted ? 'border-[#0A0A0A]/25' : 'border-white/40'
          }`}
        />
      ))}

      {children}
    </div>
  );
}
