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

interface MercuryDrop {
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
}

/**
 * Full-viewport monochrome liquid water & caustic refraction canvas.
 * Moving or tapping spawns expanding concentric water ripples, specular refraction rings,
 * and floating mercury droplets; gently shifts tone when scrolled into the inverted white Contact stage.
 */
export function LiquidWaterCanvas({ active }: LiquidWaterCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas || !active) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let width = window.innerWidth;
    let height = window.innerHeight;
    let dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    let rafId = 0;
    let lastTime = performance.now();
    let time = 0;
    let invertedAmount = 0;
    let scrollVelocity = 0;
    let lastScrollY = window.scrollY;
    let lastMoveRipple = 0;
    let pointerX = width * 0.5;
    let pointerY = height * 0.45;
    let smoothX = pointerX;
    let smoothY = pointerY;
    let pointerInside = false;

    const ripples: WaterRipple[] = [];
    const drops: MercuryDrop[] = [];

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();

    // Soft silver caustic light pools moving underneath the glass UI
    const orbs: CausticOrb[] = [
      { baseX: 0.22, baseY: 0.24, radius: 340, phase: 0.4, speedX: 0.22, speedY: 0.16, driftX: 110, driftY: 70, alpha: 0.14 },
      { baseX: 0.78, baseY: 0.34, radius: 390, phase: 2.1, speedX: 0.17, speedY: 0.24, driftX: 130, driftY: 90, alpha: 0.11 },
      { baseX: 0.52, baseY: 0.76, radius: 320, phase: 4.0, speedX: 0.26, speedY: 0.14, driftX: 120, driftY: 60, alpha: 0.12 },
      { baseX: 0.15, baseY: 0.78, radius: 240, phase: 5.2, speedX: 0.2, speedY: 0.22, driftX: 80, driftY: 75, alpha: 0.08 },
    ];

    // Drifting ambient micro-mist droplets giving water/glass depth
    const mistCount = width < 768 ? 22 : 42;
    const mist = Array.from({ length: mistCount }, (_, i) => ({
      x: ((i * 97.3) % 100) / 100 * width,
      y: ((i * 61.7) % 100) / 100 * height,
      r: 0.9 + (i % 4) * 0.55,
      vy: 14 + (i % 5) * 6,
      vx: ((i % 2 === 0 ? 1 : -1) * (4 + (i % 3) * 3)),
      alpha: 0.14 + (i % 5) * 0.07,
      phase: i * 1.13,
    }));

    const spawnRipple = (x: number, y: number, maxRadius: number, strength = 1) => {
      ripples.push({ x, y, radius: 6, maxRadius, life: 1, strength });
      if (ripples.length > 26) ripples.shift();
    };

    const spawnSplash = (x: number, y: number) => {
      spawnRipple(x, y, 220, 1.0);
      spawnRipple(x, y, 145, 0.78);
      spawnRipple(x, y, 78, 0.55);

      const count = 12;
      for (let i = 0; i < count; i++) {
        const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.35;
        const speed = 42 + Math.random() * 88;
        drops.push({
          x,
          y,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          radius: 1.5 + Math.random() * 2.6,
          life: 1,
          maxLife: 0.65 + Math.random() * 0.45,
        });
      }
      if (drops.length > 48) drops.splice(0, drops.length - 48);
    };

    const onPointerMove = (e: PointerEvent) => {
      pointerX = e.clientX;
      pointerY = e.clientY;
      pointerInside = true;

      const now = performance.now();
      if (now - lastMoveRipple > 95) {
        lastMoveRipple = now;
        spawnRipple(e.clientX, e.clientY, 108, 0.48);
      }
    };

    const onPointerDown = (e: PointerEvent) => {
      pointerX = e.clientX;
      pointerY = e.clientY;
      spawnSplash(e.clientX, e.clientY);
    };

    const onPointerLeave = () => {
      pointerInside = false;
    };

    const onScroll = () => {
      const sy = window.scrollY;
      scrollVelocity = Math.max(-60, Math.min(60, sy - lastScrollY));
      lastScrollY = sy;
    };

    window.addEventListener('resize', resize);
    window.addEventListener('pointermove', onPointerMove, { passive: true });
    window.addEventListener('pointerdown', onPointerDown, { passive: true });
    document.addEventListener('pointerleave', onPointerLeave);
    window.addEventListener('scroll', onScroll, { passive: true });

    const render = (now: number) => {
      const dt = Math.min(0.05, (now - lastTime) / 1000);
      lastTime = now;
      time += dt;
      scrollVelocity *= 0.9;

      // Detect whether user is in the inverted pearl-white Contact finale
      const contactEl = document.getElementById('contact');
      const targetInverted =
        contactEl && contactEl.getBoundingClientRect().top <= height * 0.55 ? 1 : 0;
      invertedAmount += (targetInverted - invertedAmount) * 0.08;

      smoothX += (pointerX - smoothX) * 0.1;
      smoothY += (pointerY - smoothY) * 0.1;

      ctx.clearRect(0, 0, width, height);

      const isLight = invertedAmount > 0.5;
      const baseRgb = isLight ? '10, 10, 12' : '244, 244, 242';
      const glowScale = isLight ? 0.55 : 1;

      // 1. Drifting monochrome caustic liquid-glass light pools
      for (const orb of orbs) {
        const cx = orb.baseX * width + Math.sin(time * orb.speedX + orb.phase) * orb.driftX;
        const cy =
          orb.baseY * height +
          Math.cos(time * orb.speedY + orb.phase) * orb.driftY -
          scrollVelocity * 0.8;
        const grad = ctx.createRadialGradient(cx, cy, 0, cx, cy, orb.radius);
        const a = orb.alpha * glowScale;
        grad.addColorStop(0, `rgba(${baseRgb}, ${a.toFixed(3)})`);
        grad.addColorStop(0.45, `rgba(${baseRgb}, ${(a * 0.32).toFixed(3)})`);
        grad.addColorStop(1, `rgba(${baseRgb}, 0)`);
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(cx, cy, orb.radius, 0, Math.PI * 2);
        ctx.fill();
      }

      // 2. Smooth flowing horizontal liquid caustic ribbons
      ctx.save();
      for (let r = 0; r < 3; r++) {
        const yBase = height * (0.28 + r * 0.24);
        ctx.beginPath();
        const step = 28;
        for (let x = 0; x <= width + step; x += step) {
          const wave =
            Math.sin(x * 0.0042 + time * (0.65 + r * 0.16) + r * 1.9) * (20 + r * 8) +
            Math.cos(x * 0.0085 - time * 0.45) * 9 +
            scrollVelocity * 0.35;
          if (x === 0) ctx.moveTo(x, yBase + wave);
          else ctx.lineTo(x, yBase + wave);
        }
        ctx.strokeStyle = `rgba(${baseRgb}, ${(isLight ? 0.055 : 0.065).toFixed(3)})`;
        ctx.lineWidth = 1.2;
        ctx.stroke();
      }
      ctx.restore();

      // 3. Soft cursor caustic illumination pool following the pointer
      if (pointerInside) {
        const pGrad = ctx.createRadialGradient(smoothX, smoothY, 0, smoothX, smoothY, 170);
        pGrad.addColorStop(0, `rgba(${baseRgb}, ${(isLight ? 0.09 : 0.11).toFixed(3)})`);
        pGrad.addColorStop(0.6, `rgba(${baseRgb}, ${(isLight ? 0.025 : 0.03).toFixed(3)})`);
        pGrad.addColorStop(1, `rgba(${baseRgb}, 0)`);
        ctx.fillStyle = pGrad;
        ctx.beginPath();
        ctx.arc(smoothX, smoothY, 170, 0, Math.PI * 2);
        ctx.fill();
      }

      // 4. Ambient rising/drifting silver water micro-droplets
      for (const m of mist) {
        m.y += (m.vy + scrollVelocity * 0.45) * dt;
        m.x += (m.vx + Math.sin(time * 0.8 + m.phase) * 9) * dt;
        if (m.y > height + 10) {
          m.y = -10;
          m.x = Math.random() * width;
        } else if (m.y < -12) {
          m.y = height + 8;
        }
        if (m.x > width + 10) m.x = -10;
        if (m.x < -10) m.x = width + 10;

        ctx.fillStyle = `rgba(${baseRgb}, ${(m.alpha * glowScale).toFixed(3)})`;
        ctx.beginPath();
        ctx.arc(m.x, m.y, m.r, 0, Math.PI * 2);
        ctx.fill();
      }

      // 5. Concentric water ripples (dual refracting specular edges)
      for (let i = ripples.length - 1; i >= 0; i--) {
        const rp = ripples[i];
        rp.radius += (rp.maxRadius - rp.radius) * Math.min(1, dt * 3.6) + dt * 28;
        rp.life = Math.max(0, 1 - rp.radius / rp.maxRadius);

        if (rp.life <= 0.02) {
          ripples.splice(i, 1);
          continue;
        }

        const alpha = rp.life * rp.life * 0.34 * rp.strength;
        ctx.strokeStyle = `rgba(${baseRgb}, ${alpha.toFixed(3)})`;
        ctx.lineWidth = 1.15;
        ctx.beginPath();
        ctx.arc(rp.x, rp.y, rp.radius, 0, Math.PI * 2);
        ctx.stroke();

        // Inner caustic echo ring
        if (rp.radius > 14) {
          ctx.strokeStyle = `rgba(${baseRgb}, ${(alpha * 0.45).toFixed(3)})`;
          ctx.lineWidth = 0.7;
          ctx.beginPath();
          ctx.arc(rp.x, rp.y, rp.radius - 7, 0, Math.PI * 2);
          ctx.stroke();
        }
      }

      // 6. Specular mercury splash droplets on click/tap
      for (let i = drops.length - 1; i >= 0; i--) {
        const d = drops[i];
        d.x += d.vx * dt;
        d.y += d.vy * dt;
        d.vx *= 0.94;
        d.vy *= 0.94;
        d.life -= dt / d.maxLife;

        if (d.life <= 0) {
          drops.splice(i, 1);
          continue;
        }

        ctx.fillStyle = `rgba(${baseRgb}, ${(d.life * 0.65).toFixed(3)})`;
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
      className="pointer-events-none fixed inset-0 z-0 h-full w-full"
    />
  );
}
