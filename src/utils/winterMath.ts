export interface Snowflake {
  x: number;
  y: number;
  radius: number;
  speedY: number;
  driftPhase: number;
  driftAmp: number;
  driftSpeed: number;
  opacity: number;
  layer: 0 | 1 | 2;
}

export interface CrackSegment {
  points: Array<{ x: number; y: number }>;
  opacity: number;
}

/**
 * Simple deterministic PRNG (Mulberry32) so particle tests and crack geometry are repeatable.
 */
export function createSeededRandom(seed: number): () => number {
  let state = seed >>> 0;
  return () => {
    state += 0x6d2b79f5;
    let t = state;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/**
 * Generates layered snowflakes across a viewport with depth-scaled speed, size, and opacity.
 */
export function createSnowflakes(
  count: number,
  width: number,
  height: number,
  seed = 2026
): Snowflake[] {
  const safeCount = Math.max(0, Math.floor(count));
  const safeW = Math.max(1, width);
  const safeH = Math.max(1, height);
  const rand = createSeededRandom(seed);

  return Array.from({ length: safeCount }, (_, i) => {
    const r = rand();
    const layer: 0 | 1 | 2 = r < 0.5 ? 0 : r < 0.85 ? 1 : 2;
    const radius =
      layer === 0 ? 0.9 + rand() * 0.9 : layer === 1 ? 1.5 + rand() * 1.2 : 2.3 + rand() * 1.6;
    const speedY =
      layer === 0 ? 16 + rand() * 16 : layer === 1 ? 30 + rand() * 24 : 50 + rand() * 34;
    const opacity =
      layer === 0 ? 0.16 + rand() * 0.16 : layer === 1 ? 0.28 + rand() * 0.22 : 0.42 + rand() * 0.28;

    return {
      x: rand() * safeW,
      y: rand() * safeH,
      radius: Number(radius.toFixed(2)),
      speedY: Number(speedY.toFixed(2)),
      driftPhase: (i * 0.618 + rand() * Math.PI * 2) % (Math.PI * 2),
      driftAmp: layer === 0 ? 8 + rand() * 10 : layer === 1 ? 16 + rand() * 14 : 24 + rand() * 18,
      driftSpeed: 0.45 + rand() * 0.9,
      opacity: Number(opacity.toFixed(2)),
      layer,
    };
  });
}

/**
 * Advances a single snowflake by dt seconds with horizontal sine sway, wind gust,
 * optional cursor breeze repulsion, and seamless wrap-around at viewport edges.
 */
export function stepSnowflake(
  flake: Snowflake,
  dt: number,
  width: number,
  height: number,
  windX = 0,
  scrollVelocityY = 0,
  pointer: { x: number; y: number } | null = null
): Snowflake {
  const safeDt = Math.min(0.08, Math.max(0, dt));
  const safeW = Math.max(1, width);
  const safeH = Math.max(1, height);

  const depthFactor = flake.layer === 0 ? 0.45 : flake.layer === 1 ? 0.8 : 1.2;
  const nextPhase = flake.driftPhase + flake.driftSpeed * safeDt;
  let nextX =
    flake.x + (Math.sin(nextPhase) * flake.driftAmp + windX * depthFactor) * safeDt;
  let nextY =
    flake.y + (flake.speedY + scrollVelocityY * depthFactor * 0.18) * safeDt;

  // Gentle cursor breeze push for nearby flakes
  if (pointer) {
    const dx = nextX - pointer.x;
    const dy = nextY - pointer.y;
    const dist = Math.hypot(dx, dy);
    const breezeRadius = 110;
    if (dist > 0 && dist < breezeRadius) {
      const push = (1 - dist / breezeRadius) * 28 * depthFactor * safeDt;
      nextX += (dx / dist) * push;
      nextY += (dy / dist) * push * 0.45;
    }
  }

  // Wrap around cleanly
  if (nextY > safeH + flake.radius * 2) {
    nextY = -flake.radius * 2;
  } else if (nextY < -flake.radius * 4) {
    nextY = safeH + flake.radius;
  }

  if (nextX > safeW + flake.radius * 2) {
    nextX = -flake.radius * 2;
  } else if (nextX < -flake.radius * 2) {
    nextX = safeW + flake.radius * 2;
  }

  return {
    ...flake,
    x: nextX,
    y: nextY,
    driftPhase: nextPhase,
  };
}

/**
 * Generates jagged crystalline ice-crack polylines radiating outward from an impact point.
 */
export function computeCrackSegments(
  originX: number,
  originY: number,
  seed: number,
  branchCount = 5,
  maxRadius = 64
): CrackSegment[] {
  const rand = createSeededRandom(seed);
  const count = Math.max(1, Math.min(10, Math.floor(branchCount)));
  const segments: CrackSegment[] = [];

  for (let i = 0; i < count; i++) {
    const baseAngle = (Math.PI * 2 * i) / count + (rand() - 0.5) * 0.48;
    const steps = 3 + Math.floor(rand() * 2);
    const targetLen = maxRadius * (0.55 + rand() * 0.5);
    const pts: Array<{ x: number; y: number }> = [{ x: originX, y: originY }];
    let angle = baseAngle;
    let cx = originX;
    let cy = originY;

    for (let s = 1; s <= steps; s++) {
      const stepLen = targetLen / steps;
      angle += (rand() - 0.5) * 0.55;
      cx += Math.cos(angle) * stepLen;
      cy += Math.sin(angle) * stepLen;
      pts.push({ x: Number(cx.toFixed(1)), y: Number(cy.toFixed(1)) });

      // Occasional tiny side fracture spur
      if (s === 2 && rand() > 0.45) {
        const spurAngle = angle + (rand() > 0.5 ? 0.65 : -0.65);
        const spurLen = stepLen * (0.45 + rand() * 0.4);
        segments.push({
          points: [
            { x: Number(cx.toFixed(1)), y: Number(cy.toFixed(1)) },
            {
              x: Number((cx + Math.cos(spurAngle) * spurLen).toFixed(1)),
              y: Number((cy + Math.sin(spurAngle) * spurLen).toFixed(1)),
            },
          ],
          opacity: 0.42,
        });
      }
    }

    segments.push({ points: pts, opacity: Number((0.65 + rand() * 0.3).toFixed(2)) });
  }

  return segments;
}
