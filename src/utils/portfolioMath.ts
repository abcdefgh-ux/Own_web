export interface PointerPoint {
  x: number;
  y: number;
}

export interface GlyphTransform {
  translateX: number;
  translateY: number;
  skewX: number;
  scaleY: number;
  scaleX: number;
}

export interface GlyphPhysicsOptions {
  radius?: number;
  maxTranslateX?: number;
  maxTranslateY?: number;
  maxSkew?: number;
  maxScaleY?: number;
  reducedMotion?: boolean;
}

export interface HeroMorphState {
  navWordmarkOpacity: number;
  navWordmarkTranslateY: number;
  navBackgroundOpacity: number;
  heroNameOpacity: number;
  heroNameScale: number;
  heroNameTranslateY: number;
}

export interface InquiryFormInput {
  name: string;
  email: string;
  company?: string;
  message: string;
}

export interface InquiryValidationErrors {
  name?: string;
  email?: string;
  message?: string;
}

export function clamp(value: number, min: number, max: number): number {
  if (Number.isNaN(value)) return min;
  return Math.min(max, Math.max(min, value));
}

/**
 * Computes radial kinetic distortion for a single glyph in the hero name.
 * Smoothly pushes nearby letters away along the pointer vector, stretches
 * vertical proportion slightly, and introduces subtle typographic skew.
 */
export function computeGlyphDisplacement(
  glyphCenter: PointerPoint,
  pointer: PointerPoint | null,
  options: GlyphPhysicsOptions = {}
): GlyphTransform {
  if (!pointer || options.reducedMotion) {
    return { translateX: 0, translateY: 0, skewX: 0, scaleY: 1, scaleX: 1 };
  }

  const radius = options.radius ?? 260;
  const maxTranslateX = options.maxTranslateX ?? 26;
  const maxTranslateY = options.maxTranslateY ?? 34;
  const maxSkew = options.maxSkew ?? 16;
  const maxScaleY = options.maxScaleY ?? 0.28;

  const dx = glyphCenter.x - pointer.x;
  const dy = glyphCenter.y - pointer.y;
  const distance = Math.hypot(dx, dy);

  if (distance >= radius || distance === 0) {
    return { translateX: 0, translateY: 0, skewX: 0, scaleY: 1, scaleX: 1 };
  }

  // Smooth cubic falloff so letters near the cursor distort sharply without snapping at the rim
  const normalized = 1 - distance / radius;
  const influence = normalized * normalized * (3 - 2 * normalized);

  const dirX = dx / distance;
  const dirY = dy / distance;

  return {
    translateX: Number((dirX * influence * maxTranslateX).toFixed(2)),
    translateY: Number((dirY * influence * maxTranslateY).toFixed(2)),
    skewX: Number(clamp(dirX * influence * maxSkew, -maxSkew, maxSkew).toFixed(2)),
    scaleY: Number((1 + influence * maxScaleY).toFixed(3)),
    scaleX: Number((1 - influence * 0.08).toFixed(3)),
  };
}

/**
 * Computes damped magnetic button offset relative to button center.
 */
export function computeMagneticOffset(
  pointer: PointerPoint,
  center: PointerPoint,
  strength = 0.28,
  maxOffset = 14,
  reducedMotion = false
): PointerPoint {
  if (reducedMotion) {
    return { x: 0, y: 0 };
  }

  const rawX = (pointer.x - center.x) * strength;
  const rawY = (pointer.y - center.y) * strength;

  return {
    x: Number(clamp(rawX, -maxOffset, maxOffset).toFixed(2)),
    y: Number(clamp(rawY, -maxOffset, maxOffset).toFixed(2)),
  };
}

/**
 * Interpolates the hero name shrink & fixed navigation wordmark reveal
 * from a normalized scroll progress value in [0, 1].
 */
export function computeHeroMorphState(progress: number): HeroMorphState {
  const p = clamp(progress, 0, 1);

  // Giant hero text shrinks smoothly as it travels upward toward the nav bar
  const heroNameScale = Number((1 - p * 0.62).toFixed(3));
  const heroNameTranslateY = Number((-p * 120).toFixed(2));
  const heroNameOpacity = Number(clamp(1 - (p - 0.15) / 0.55, 0, 1).toFixed(3));

  // Fixed navigation wordmark settles in once the hero starts collapsing
  const navWordmarkOpacity = Number(clamp((p - 0.42) / 0.36, 0, 1).toFixed(3));
  const navWordmarkTranslateY = Number(((1 - navWordmarkOpacity) * 10).toFixed(2));
  const navBackgroundOpacity = Number(clamp((p - 0.12) / 0.32, 0, 1).toFixed(3));

  return {
    navWordmarkOpacity,
    navWordmarkTranslateY,
    navBackgroundOpacity,
    heroNameOpacity,
    heroNameScale,
    heroNameTranslateY,
  };
}

/**
 * Splits editorial copy into individual non-empty words for scroll-linked opacity reveals.
 */
export function splitIntoWordTokens(text: string): string[] {
  return text
    .trim()
    .split(/\s+/)
    .filter((word) => word.length > 0);
}

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

/**
 * Validates the client-side contact brief form with clear field-level messages.
 */
export function validateInquiryForm(input: InquiryFormInput): InquiryValidationErrors {
  const errors: InquiryValidationErrors = {};

  const trimmedName = input.name.trim();
  const trimmedEmail = input.email.trim();
  const trimmedMessage = input.message.trim();

  if (trimmedName.length < 2) {
    errors.name = 'Please enter your name.';
  }

  if (!EMAIL_PATTERN.test(trimmedEmail)) {
    errors.email = 'Please enter a valid email address.';
  }

  if (trimmedMessage.length < 15) {
    errors.message = 'Please share a brief note (at least 15 characters).';
  }

  return errors;
}

/**
 * Builds a properly encoded mailto URI from validated inquiry fields.
 */
export function buildMailtoLink(recipient: string, input: InquiryFormInput): string {
  const subject = input.company?.trim()
    ? `Growth inquiry from ${input.name.trim()} (${input.company.trim()})`
    : `Growth inquiry from ${input.name.trim()}`;

  const bodyLines = [
    `Name: ${input.name.trim()}`,
    `Email: ${input.email.trim()}`,
    ...(input.company?.trim() ? [`Company: ${input.company.trim()}`] : []),
    '',
    'Project brief:',
    input.message.trim(),
  ];

  return `mailto:${recipient}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(bodyLines.join('\n'))}`;
}
