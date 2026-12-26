export interface TiltState {
  rotateX: number;
  rotateY: number;
  glareX: number;
  glareY: number;
}

export function clampVal(value: number, min: number, max: number): number {
  if (Number.isNaN(value)) return min;
  return Math.min(max, Math.max(min, value));
}

/**
 * Converts live scroll velocity (px/s) into a subtle, cinema-grade skew angle.
 * Used by horizontal galleries and velocity-reactive marquees.
 */
export function computeScrollSkew(velocity: number, sensitivity = 0.008, maxDeg = 7): number {
  const raw = velocity * sensitivity;
  return Number(clampVal(raw, -maxDeg, maxDeg).toFixed(2));
}

/**
 * Computes damped 3D perspective tilt angles and glare hotspot percentages
 * from pointer coordinates inside a card rectangle.
 */
export function computeTiltTransform(
  normX: number,
  normY: number,
  maxTiltDeg = 7,
  reducedMotion = false
): TiltState {
  if (reducedMotion) {
    return { rotateX: 0, rotateY: 0, glareX: 50, glareY: 50 };
  }

  const cx = clampVal(normX, 0, 1);
  const cy = clampVal(normY, 0, 1);

  return {
    rotateX: Number(((0.5 - cy) * maxTiltDeg * 2).toFixed(2)),
    rotateY: Number(((cx - 0.5) * maxTiltDeg * 2).toFixed(2)),
    glareX: Number((cx * 100).toFixed(1)),
    glareY: Number((cy * 100).toFixed(1)),
  };
}

/**
 * Smooth exponential ease-out used by rolling KPI counters and modal curtains.
 */
export function easeOutExpo(t: number): number {
  const p = clampVal(t, 0, 1);
  return p === 1 ? 1 : 1 - Math.pow(2, -10 * p);
}

/**
 * Parses a display metric string (e.g., "4.1×", "−38%", "180+") into prefix,
 * numeric value, decimal precision, and suffix so it can roll up smoothly.
 */
export function parseMetricValue(raw: string): {
  prefix: string;
  target: number;
  decimals: number;
  suffix: string;
} | null {
  const match = raw.match(/^([^0-9]*)(\d+(?:\.\d+)?)(.*)$/);
  if (!match) return null;

  const [, prefix, numStr, suffix] = match;
  const decimalIndex = numStr.indexOf('.');
  return {
    prefix,
    target: Number(numStr),
    decimals: decimalIndex === -1 ? 0 : numStr.length - decimalIndex - 1,
    suffix,
  };
}

export function formatRolledMetric(raw: string, progress: number): string {
  const parsed = parseMetricValue(raw);
  if (!parsed) return raw;
  const eased = easeOutExpo(progress);
  const current = parsed.target * eased;
  return `${parsed.prefix}${current.toFixed(parsed.decimals)}${parsed.suffix}`;
}
