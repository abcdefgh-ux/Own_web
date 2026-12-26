import { useRef, type ReactNode, type MouseEventHandler } from 'react';
import { computeMagneticOffset } from '../utils/portfolioMath';

interface MagneticButtonProps {
  children: ReactNode;
  className?: string;
  onClick?: MouseEventHandler<HTMLButtonElement | HTMLAnchorElement>;
  href?: string;
  type?: 'button' | 'submit' | 'reset';
  ariaLabel?: string;
  cursorLabel?: string;
  reducedMotion?: boolean;
  strength?: number;
  maxOffset?: number;
  target?: string;
  rel?: string;
}

export function MagneticButton({
  children,
  className = '',
  onClick,
  href,
  type = 'button',
  ariaLabel,
  cursorLabel = 'OPEN',
  reducedMotion = false,
  strength = 0.24,
  maxOffset = 10,
  target,
  rel,
}: MagneticButtonProps) {
  const outerRef = useRef<HTMLButtonElement & HTMLAnchorElement>(null);
  const innerRef = useRef<HTMLSpanElement>(null);

  const handlePointerMove = (clientX: number, clientY: number) => {
    if (reducedMotion || !outerRef.current) return;
    const rect = outerRef.current.getBoundingClientRect();
    const offset = computeMagneticOffset(
      { x: clientX, y: clientY },
      { x: rect.left + rect.width / 2, y: rect.top + rect.height / 2 },
      strength,
      maxOffset,
      reducedMotion
    );
    outerRef.current.style.transform = `translate3d(${offset.x}px, ${offset.y}px, 0)`;
    if (innerRef.current) {
      innerRef.current.style.transform = `translate3d(${offset.x * 0.4}px, ${offset.y * 0.4}px, 0)`;
    }
  };

  const resetPosition = () => {
    if (outerRef.current) {
      outerRef.current.style.transform = 'translate3d(0, 0, 0)';
    }
    if (innerRef.current) {
      innerRef.current.style.transform = 'translate3d(0, 0, 0)';
    }
  };

  const sharedClasses = `inline-flex items-center justify-center whitespace-nowrap shrink-0 transition-[transform,background-color,color,border-color] duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] will-change-transform ${className}`;

  const innerContent = (
    <span
      ref={innerRef}
      className="inline-flex items-center justify-center gap-2 transition-transform duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] will-change-transform"
    >
      {children}
    </span>
  );

  if (href) {
    return (
      <a
        ref={outerRef}
        href={href}
        onClick={onClick}
        aria-label={ariaLabel}
        data-cursor={cursorLabel}
        target={target}
        rel={rel}
        onPointerMove={(e) => {
          if (e.pointerType === 'mouse') handlePointerMove(e.clientX, e.clientY);
        }}
        onPointerLeave={resetPosition}
        onBlur={resetPosition}
        className={sharedClasses}
      >
        {innerContent}
      </a>
    );
  }

  return (
    <button
      ref={outerRef}
      type={type}
      onClick={onClick}
      aria-label={ariaLabel}
      data-cursor={cursorLabel}
      onPointerMove={(e) => {
        if (e.pointerType === 'mouse') handlePointerMove(e.clientX, e.clientY);
      }}
      onPointerLeave={resetPosition}
      onBlur={resetPosition}
      className={sharedClasses}
    >
      {innerContent}
    </button>
  );
}
