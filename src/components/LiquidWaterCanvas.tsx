import { useEffect, useRef } from 'react';

interface LiquidWaterCanvasProps {
  active: boolean;
}

interface WaterRipple {
  x: number;
  y: number;
  radius: number;
  maxRadius: number;
  life: number;
  strength: number;
}

interface WaterDrop {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  life: number;
  maxLife: number;
}

interface CausticOrb {
  baseX: number;
  baseY: number;
  radius: number;
  phase: number;
  speedX: number;
  speedY: number;
  driftX: number;
  driftY: number;
  alpha: number;
  rgb: string;
}

/**
 * Lightweight 60fps refreshing 3-colour blue liquid water canvas.
 * Ambient ocean/azure/sky caustics + flowing ribbons + click ripples (zero cursor-move overhead).
 */
export function LiquidWaterCanvas({ active }: LiquidWaterCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas || !active) return;

    const ctx = canvas.getContext('2d', { alpha: true });
    if (!ctx) return;

    let width = window.innerWidth;
    let height = window.innerHeight;
    let dpr = Math.min(window.devicePixelRatio || 1, 1.25);
    let rafId = 0;
    let lastTime = performance.now();
    let time = 0;
    let invertedAmount = 0;
    let scrollVelocity = 0;
    let lastScrollY = window.scrollY;
    let contactTop = Infinity;

    const ripples: WaterRipple[] = [];
    const drops: WaterDrop[] = [];

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 1.25);
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();

    // 3-colour refreshing blue caustic pools: ocean azure, electric cerulean, glacier sky
    const orbs: CausticOrb[] = [
      { baseX: 0.18, baseY: 0.22, radius: 360, phase: 0.4, speedX: 0.18, speedY: 0.14, driftX: 85, driftY: 55, alpha: 0.22, rgb: '56, 189, 248' },
      { baseX: 0.82, baseY: 0.32, radius: 410, phase: 2.1, speedX: 0.15, speedY: 0.2, driftX: 95, driftY: 70, alpha: 0.24, rgb: '14, 165, 233' },
      { baseX: 0.52, baseY: 0.78, radius: 350, phase: 4.0, speedX: 0.2, speedY: 0.12, driftX: 90, driftY: 45, alpha: 0.18, rgb: '186, 230, 253' },
    ];

    const mistCount = width < 768 ? 14 : 26;
    const mist = Array.from({ length: mistCount }, (_, i) => ({
      x: (((i * 97.3) % 100) / 100) * width,
      y: (((i * 61.7) % 100) / 100) * height,
      r: 1.0 + (i % 3) * 0.6,
      vy: 12 + (i % 4) * 5,
      vx: (i % 2 === 0 ? 1 : -1) * (3 + (i % 3) * 2.5),
      alpha: 0.16 + (i % 4) * 0.07,
      phase: i * 1.13,
    }));

    const spawnRipple = (x: number, y: number, maxRadius: number, strength = 1) => {
      ripples.push({ x, y, radius: 6, maxRadius, life: 1, strength });
      if (ripples.length > 18) ripples.shift();
    };

    const spawnSplash = (x: number, y: number) => {
      spawnRipple(x, y, 200, 1.0);
      spawnRipple(x, y, 128, 0.72);
      for (let i = 0; i < 8; i++) {
        const angle = (Math.PI * 2 * i) / 8 + (Math.random() - 0.5) * 0.3;
        const speed = 38 + Math.random() * 72;
        drops.push({
          x,
          y,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          radius: 1.5 + Math.random() * 2.2,
          life: 1,
          maxLife: 0.55 + Math.random() * 0.35,
        });
      }
      if (drops.length > 32) drops.splice(0, drops.length - 32);
    };

    const updateContactTop = () => {
      const contactEl = document.getElementById('contact');
      contactTop = contactEl ? contactEl.getBoundingClientRect().top : Infinity;
    };

    const onPointerDown = (e: PointerEvent) => {
      spawnSplash(e.clientX, e.clientY);
    };

    const onScroll = () => {
      const sy = window.scrollY;
      scrollVelocity = Math.max(-45, Math.min(45, sy - lastScrollY));
      lastScrollY = sy;
      updateContactTop();
    };

    updateContactTop();
    window.addEventListener('resize', resize, { passive: true });
    window.addEventListener('pointerdown', onPointerDown, { passive: true });
    window.addEventListener('scroll', onScroll, { passive: true });

    const render = (now: number) => {
      const dt = Math.min(0.05, (now - lastTime) / 1000);
      lastTime = now;
      time += dt;
      scrollVelocity *= 0.88;

      const targetInverted = contactTop <= height * 0.55 ? 1 : 0;
      invertedAmount += (targetInverted - invertedAmount) * 0.1;

      ctx.clearRect(0, 0, width, height);

      const isLight = invertedAmount > 0.5;
      const accentRgb = isLight ? '14, 92, 173' : '224, 242, 254';
      const glowScale = isLight ? 0.28 : 1;

      // 1. Drifting 3-colour blue caustic pools
      for (const orb of orbs) {
        const cx = orb.baseX * width + Math.sin(time * orb.speedX + orb.phase) * orb.driftX;
        const cy =
          orb.baseY * height +
          Math.cos(time * orb.speedY + orb.phase) * orb.driftY -
          scrollVelocity * 0.4;
        const grad = ctx.createRadialGradient(cx, cy, 0, cx, cy, orb.radius);
        const a = orb.alpha * glowScale;
        grad.addColorStop(0, `rgba(${orb.rgb}, ${a.toFixed(3)})`);
        grad.addColorStop(0.5, `rgba(${orb.rgb}, ${(a * 0.28).toFixed(3)})`);
        grad.addColorStop(1, `rgba(${orb.rgb}, 0)`);
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(cx, cy, orb.radius, 0, Math.PI * 2);
        ctx.fill();
      }

      // 2. Two crisp flowing water caustic ribbons
      ctx.strokeStyle = `rgba(${accentRgb}, ${(isLight ? 0.08 : 0.1).toFixed(3)})`;
      ctx.lineWidth = 1.15;
      for (let r = 0; r < 2; r++) {
        const yBase = height * (0.34 + r * 0.3);
        ctx.beginPath();
        const step = 42;
        for (let x = 0; x <= width + step; x += step) {
          const wave =
            Math.sin(x * 0.004 + time * (0.62 + r * 0.14) + r * 2.1) * (18 + r * 7) +
            Math.cos(x * 0.008 - time * 0.4) * 8;
          if (x === 0) ctx.moveTo(x, yBase + wave);
          else ctx.lineTo(x, yBase + wave);
        }
        ctx.stroke();
      }

      // 3. Soft drifting water droplets
      for (const m of mist) {
        m.y += (m.vy + scrollVelocity * 0.3) * dt;
        m.x += (m.vx + Math.sin(time * 0.75 + m.phase) * 7) * dt;
        if (m.y > height + 10) {
          m.y = -10;
          m.x = Math.random() * width;
        } else if (m.y < -12) {
          m.y = height + 8;
        }
        if (m.x > width + 10) m.x = -10;
        if (m.x < -10) m.x = width + 10;

        ctx.fillStyle = `rgba(${accentRgb}, ${(m.alpha * glowScale).toFixed(3)})`;
        ctx.beginPath();
        ctx.arc(m.x, m.y, m.r, 0, Math.PI * 2);
        ctx.fill();
      }

      // 4. Click/tap ripples only (zero mouse-move lag)
      for (let i = ripples.length - 1; i >= 0; i--) {
        const rp = ripples[i];
        rp.radius += (rp.maxRadius - rp.radius) * Math.min(1, dt * 4.2) + dt * 32;
        rp.life = Math.max(0, 1 - rp.radius / rp.maxRadius);
        if (rp.life <= 0.02) {
          ripples.splice(i, 1);
          continue;
        }
        const alpha = rp.life * rp.life * 0.4 * rp.strength;
        ctx.strokeStyle = `rgba(${accentRgb}, ${alpha.toFixed(3)})`;
        ctx.lineWidth = 1.25;
        ctx.beginPath();
        ctx.arc(rp.x, rp.y, rp.radius, 0, Math.PI * 2);
        ctx.stroke();
      }

      // 5. Splash droplets on click/tap
      for (let i = drops.length - 1; i >= 0; i--) {
        const d = drops[i];
        d.x += d.vx * dt;
        d.y += d.vy * dt;
        d.vx *= 0.93;
        d.vy *= 0.93;
        d.life -= dt / d.maxLife;
        if (d.life <= 0) {
          drops.splice(i, 1);
          continue;
        }
        ctx.fillStyle = `rgba(${accentRgb}, ${(d.life * 0.65).toFixed(3)})`;
        ctx.beginPath();
        ctx.arc(d.x, d.y, d.radius * (0.4 + d.life * 0.6), 0, Math.PI * 2);
        ctx.fill();
      }

      rafId = requestAnimationFrame(render);
    };

    rafId = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
      window.removeEventListener('pointerdown', onPointerDown);
      window.removeEventListener('scroll', onScroll);
    };
  }, [active]);

  if (!active) return null;

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 h-full w-full"
    />
  );
}
