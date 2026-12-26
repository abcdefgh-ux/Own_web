import { useEffect, useRef } from 'react';
import {
  computeCrackSegments,
  createSnowflakes,
  stepSnowflake,
  type CrackSegment,
  type Snowflake,
} from '../utils/winterMath';

interface WinterAtmosphereProps {
  active: boolean;
}

interface BurstParticle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  life: number;
  maxLife: number;
}

interface CrackBurst {
  segments: CrackSegment[];
  life: number;
  maxLife: number;
  inverted: boolean;
}

export function WinterAtmosphere({ active }: WinterAtmosphereProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    if (!active) return;

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let width = window.innerWidth;
    let height = window.innerHeight;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();

    const flakeCount = width < 640 ? 36 : width < 1024 ? 56 : 76;
    let flakes: Snowflake[] = createSnowflakes(flakeCount, width, height, 2026);
    const bursts: BurstParticle[] = [];
    const cracks: CrackBurst[] = [];

    let pointer: { x: number; y: number } | null = null;
    let lastScrollY = window.scrollY;
    let scrollVelocityY = 0;
    let lastTime = performance.now();
    let rafId = 0;
    let crackSeed = 101;

    const getContactTop = () => {
      const contact = document.getElementById('contact');
      if (!contact) return Number.POSITIVE_INFINITY;
      return contact.getBoundingClientRect().top;
    };

    const spawnFrostBurst = (clientX: number, clientY: number) => {
      const overInverted = clientY >= getContactTop();
      crackSeed += 17;
      cracks.push({
        segments: computeCrackSegments(clientX, clientY, crackSeed, 5, 58),
        life: 0,
        maxLife: 1.35,
        inverted: overInverted,
      });

      for (let i = 0; i < 12; i++) {
        const angle = (Math.PI * 2 * i) / 12 + (Math.random() - 0.5) * 0.4;
        const speed = 28 + Math.random() * 68;
        bursts.push({
          x: clientX,
          y: clientY,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed - 12,
          radius: 1 + Math.random() * 2,
          life: 0,
          maxLife: 0.75 + Math.random() * 0.45,
        });
      }
    };

    const onPointerMove = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') return;
      pointer = { x: e.clientX, y: e.clientY };
    };

    const onPointerLeave = () => {
      pointer = null;
    };

    const onPointerDown = (e: PointerEvent) => {
      const target = e.target as HTMLElement | null;
      // Avoid interfering with modal dialogs or text inputs
      if (target?.closest('[role="dialog"], input, textarea')) return;
      spawnFrostBurst(e.clientX, e.clientY);
    };

    const onScroll = () => {
      const nextY = window.scrollY;
      const delta = nextY - lastScrollY;
      lastScrollY = nextY;
      scrollVelocityY = Math.max(-240, Math.min(240, -delta * 4.5));
    };

    window.addEventListener('resize', resize);
    window.addEventListener('pointermove', onPointerMove, { passive: true });
    window.addEventListener('pointerdown', onPointerDown, { passive: true });
    document.addEventListener('pointerleave', onPointerLeave);
    window.addEventListener('scroll', onScroll, { passive: true });

    const loop = (now: number) => {
      const dt = Math.min(0.05, Math.max(0.001, (now - lastTime) / 1000));
      lastTime = now;

      // Gentle breathing wind wave
      const windX = Math.sin(now * 0.00028) * 14 + Math.cos(now * 0.00013) * 6;
      scrollVelocityY *= Math.pow(0.06, dt);

      ctx.clearRect(0, 0, width, height);

      const contactTop = getContactTop();

      // Draw layered falling snow (switches cleanly to soft graphite over white Contact section)
      for (let i = 0; i < flakes.length; i++) {
        const next = stepSnowflake(
          flakes[i],
          dt,
          width,
          height,
          windX,
          scrollVelocityY,
          pointer
        );
        flakes[i] = next;

        const isInverted = next.y >= contactTop;
        ctx.beginPath();
        ctx.arc(next.x, next.y, next.radius, 0, Math.PI * 2);
        if (isInverted) {
          ctx.fillStyle = `rgba(28, 28, 26, ${(next.opacity * 0.55).toFixed(3)})`;
        } else {
          ctx.fillStyle = `rgba(245, 245, 243, ${next.opacity.toFixed(3)})`;
        }
        ctx.fill();

        // Subtle crisp diamond glint on nearest snowflakes
        if (next.layer === 2 && next.radius > 3.1 && !isInverted) {
          ctx.strokeStyle = `rgba(255, 255, 255, ${(next.opacity * 0.55).toFixed(3)})`;
          ctx.lineWidth = 0.7;
          ctx.beginPath();
          ctx.moveTo(next.x - next.radius * 1.45, next.y);
          ctx.lineTo(next.x + next.radius * 1.45, next.y);
          ctx.moveTo(next.x, next.y - next.radius * 1.45);
          ctx.lineTo(next.x, next.y + next.radius * 1.45);
          ctx.stroke();
        }
      }

      // Draw interactive click/tap ice-crack bursts
      for (let i = cracks.length - 1; i >= 0; i--) {
        const crack = cracks[i];
        crack.life += dt;
        if (crack.life >= crack.maxLife) {
          cracks.splice(i, 1);
          continue;
        }
        const progress = crack.life / crack.maxLife;
        const alpha = progress < 0.14 ? progress / 0.14 : 1 - (progress - 0.14) / 0.86;
        const growFactor = Math.min(1, progress / 0.18);

        ctx.lineCap = 'round';
        ctx.lineJoin = 'round';
        for (const seg of crack.segments) {
          ctx.beginPath();
          const origin = seg.points[0];
          ctx.moveTo(origin.x, origin.y);
          for (let p = 1; p < seg.points.length; p++) {
            const pt = seg.points[p];
            ctx.lineTo(
              origin.x + (pt.x - origin.x) * growFactor,
              origin.y + (pt.y - origin.y) * growFactor
            );
          }
          ctx.lineWidth = seg.opacity > 0.5 ? 1.1 : 0.65;
          ctx.strokeStyle = crack.inverted
            ? `rgba(10, 10, 10, ${(alpha * seg.opacity * 0.45).toFixed(3)})`
            : `rgba(245, 245, 243, ${(alpha * seg.opacity * 0.72).toFixed(3)})`;
          ctx.stroke();
        }
      }

      // Draw frost sparkle burst particles
      for (let i = bursts.length - 1; i >= 0; i--) {
        const p = bursts[i];
        p.life += dt;
        if (p.life >= p.maxLife) {
          bursts.splice(i, 1);
          continue;
        }
        p.x += p.vx * dt;
        p.y += p.vy * dt;
        p.vy += 42 * dt; // subtle gravity
        p.vx *= 0.96;

        const alpha = (1 - p.life / p.maxLife) * 0.85;
        const isInverted = p.y >= contactTop;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.fillStyle = isInverted
          ? `rgba(20, 20, 18, ${(alpha * 0.6).toFixed(3)})`
          : `rgba(255, 255, 255, ${alpha.toFixed(3)})`;
        ctx.fill();
      }

      rafId = requestAnimationFrame(loop);
    };

    rafId = requestAnimationFrame(loop);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerdown', onPointerDown);
      document.removeEventListener('pointerleave', onPointerLeave);
      window.removeEventListener('scroll', onScroll);
    };
  }, [active]);

  if (!active) return null;

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      data-testid="winter-snow-canvas"
      className="pointer-events-none fixed inset-0 z-[55]"
    />
  );
}
