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

interface TrailNode {
  x: number;
  y: number;
  life: number;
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
  x: number;
  y: number;
  segments: CrackSegment[];
  life: number;
  maxLife: number;
  inverted: boolean;
}

/**
 * Interactive Awwwards Canvas Stage:
 * - Layered falling snow with scroll-wind parallax & cursor breeze
 * - Fluid velocity-reactive monochrome cursor ribbon trail
 * - Click/tap expanding shockwave ring + jagged frost cracks + sparkle bursts
 * - Automatic graphite-ink inversion across the stark white Contact finale
 */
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
    let dpr = Math.min(window.devicePixelRatio || 1, 1.5);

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

    const flakeCount = width < 640 ? 38 : width < 1024 ? 58 : 80;
    let flakes: Snowflake[] = createSnowflakes(flakeCount, width, height, 2026);
    const trail: TrailNode[] = [];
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

    const spawnFrostShockwave = (clientX: number, clientY: number) => {
      const overInverted = clientY >= getContactTop();
      crackSeed += 19;
      cracks.push({
        x: clientX,
        y: clientY,
        segments: computeCrackSegments(clientX, clientY, crackSeed, 6, 74),
        life: 0,
        maxLife: 1.45,
        inverted: overInverted,
      });

      for (let i = 0; i < 16; i++) {
        const angle = (Math.PI * 2 * i) / 16 + (Math.random() - 0.5) * 0.35;
        const speed = 38 + Math.random() * 92;
        bursts.push({
          x: clientX,
          y: clientY,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed - 14,
          radius: 1 + Math.random() * 2.2,
          life: 0,
          maxLife: 0.72 + Math.random() * 0.5,
        });
      }
    };

    const onPointerMove = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') return;
      pointer = { x: e.clientX, y: e.clientY };
      trail.push({ x: e.clientX, y: e.clientY, life: 1 });
      if (trail.length > 26) trail.shift();
    };

    const onPointerLeave = () => {
      pointer = null;
    };

    const onPointerDown = (e: PointerEvent) => {
      const target = e.target as HTMLElement | null;
      if (target?.closest('[role="dialog"], input, textarea')) return;
      spawnFrostShockwave(e.clientX, e.clientY);
    };

    const onScroll = () => {
      const nextY = window.scrollY;
      const delta = nextY - lastScrollY;
      lastScrollY = nextY;
      scrollVelocityY = Math.max(-280, Math.min(280, -delta * 5.2));
    };

    window.addEventListener('resize', resize);
    window.addEventListener('pointermove', onPointerMove, { passive: true });
    window.addEventListener('pointerdown', onPointerDown, { passive: true });
    document.addEventListener('pointerleave', onPointerLeave);
    window.addEventListener('scroll', onScroll, { passive: true });

    const loop = (now: number) => {
      const dt = Math.min(0.05, Math.max(0.001, (now - lastTime) / 1000));
      lastTime = now;

      const windX = Math.sin(now * 0.0003) * 16 + Math.cos(now * 0.00014) * 7;
      scrollVelocityY *= Math.pow(0.05, dt);

      ctx.clearRect(0, 0, width, height);
      const contactTop = getContactTop();

      // 1. Layered snowfall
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
        ctx.fillStyle = isInverted
          ? `rgba(20, 20, 18, ${(next.opacity * 0.52).toFixed(3)})`
          : `rgba(245, 245, 243, ${next.opacity.toFixed(3)})`;
        ctx.fill();

        if (next.layer === 2 && next.radius > 3.0 && !isInverted) {
          ctx.strokeStyle = `rgba(255, 255, 255, ${(next.opacity * 0.6).toFixed(3)})`;
          ctx.lineWidth = 0.7;
          ctx.beginPath();
          ctx.moveTo(next.x - next.radius * 1.5, next.y);
          ctx.lineTo(next.x + next.radius * 1.5, next.y);
          ctx.moveTo(next.x, next.y - next.radius * 1.5);
          ctx.lineTo(next.x, next.y + next.radius * 1.5);
          ctx.stroke();
        }
      }

      // 2. Fluid monochrome velocity cursor ribbon trail
      for (let i = trail.length - 1; i >= 0; i--) {
        trail[i].life -= dt * 2.6;
        if (trail[i].life <= 0) trail.splice(i, 1);
      }

      if (trail.length > 2) {
        ctx.lineCap = 'round';
        ctx.lineJoin = 'round';
        for (let i = 1; i < trail.length; i++) {
          const prev = trail[i - 1];
          const curr = trail[i];
          const t = i / trail.length;
          const isInverted = curr.y >= contactTop;
          ctx.beginPath();
          ctx.moveTo(prev.x, prev.y);
          ctx.lineTo(curr.x, curr.y);
          ctx.lineWidth = Math.max(0.5, t * 2.2 * curr.life);
          ctx.strokeStyle = isInverted
            ? `rgba(10, 10, 10, ${(t * curr.life * 0.24).toFixed(3)})`
            : `rgba(245, 245, 243, ${(t * curr.life * 0.32).toFixed(3)})`;
          ctx.stroke();
        }
      }

      // 3. Expanding click shockwave ring + crystalline fractures
      for (let i = cracks.length - 1; i >= 0; i--) {
        const crack = cracks[i];
        crack.life += dt;
        if (crack.life >= crack.maxLife) {
          cracks.splice(i, 1);
          continue;
        }
        const progress = crack.life / crack.maxLife;
        const alpha = progress < 0.12 ? progress / 0.12 : 1 - (progress - 0.12) / 0.88;
        const growFactor = Math.min(1, progress / 0.16);

        // Shockwave ring
        const ringRadius = 10 + progress * 92;
        ctx.beginPath();
        ctx.arc(crack.x, crack.y, ringRadius, 0, Math.PI * 2);
        ctx.lineWidth = Math.max(0.5, (1 - progress) * 1.4);
        ctx.strokeStyle = crack.inverted
          ? `rgba(10, 10, 10, ${(alpha * 0.28).toFixed(3)})`
          : `rgba(245, 245, 243, ${(alpha * 0.34).toFixed(3)})`;
        ctx.stroke();

        // Radiating ice cracks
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
          ctx.lineWidth = seg.opacity > 0.5 ? 1.15 : 0.65;
          ctx.strokeStyle = crack.inverted
            ? `rgba(10, 10, 10, ${(alpha * seg.opacity * 0.45).toFixed(3)})`
            : `rgba(245, 245, 243, ${(alpha * seg.opacity * 0.78).toFixed(3)})`;
          ctx.stroke();
        }
      }

      // 4. Burst sparkles
      for (let i = bursts.length - 1; i >= 0; i--) {
        const p = bursts[i];
        p.life += dt;
        if (p.life >= p.maxLife) {
          bursts.splice(i, 1);
          continue;
        }
        p.x += p.vx * dt;
        p.y += p.vy * dt;
        p.vy += 46 * dt;
        p.vx *= 0.96;

        const alpha = (1 - p.life / p.maxLife) * 0.9;
        const isInverted = p.y >= contactTop;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.fillStyle = isInverted
          ? `rgba(20, 20, 18, ${(alpha * 0.62).toFixed(3)})`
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
