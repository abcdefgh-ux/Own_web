import test from 'node:test';
import assert from 'node:assert/strict';
import {
  buildMailtoLink,
  clamp,
  computeGlyphDisplacement,
  computeHeroMorphState,
  computeMagneticOffset,
  splitIntoWordTokens,
  validateInquiryForm,
} from './portfolioMath';

test('clamp constrains values within bounds and guards NaN', () => {
  assert.equal(clamp(5, 0, 10), 5);
  assert.equal(clamp(-4, 0, 10), 0);
  assert.equal(clamp(22, 0, 10), 10);
  assert.equal(clamp(Number.NaN, 0, 10), 0);
});

test('computeGlyphDisplacement stays neutral when pointer is absent, outside radius, or reduced motion is on', () => {
  const neutral = { translateX: 0, translateY: 0, skewX: 0, scaleY: 1, scaleX: 1 };
  assert.deepEqual(computeGlyphDisplacement({ x: 100, y: 100 }, null), neutral);
  assert.deepEqual(computeGlyphDisplacement({ x: 100, y: 100 }, { x: 900, y: 900 }), neutral);
  assert.deepEqual(
    computeGlyphDisplacement({ x: 100, y: 100 }, { x: 110, y: 100 }, { reducedMotion: true }),
    neutral
  );
});

test('computeGlyphDisplacement repels glyph along pointer vector and stretches scaleY', () => {
  const result = computeGlyphDisplacement({ x: 200, y: 100 }, { x: 140, y: 100 }, { radius: 240 });
  assert.ok(result.translateX > 0, 'glyph to the right of pointer should shift further right');
  assert.equal(result.translateY, 0);
  assert.ok(result.skewX > 0);
  assert.ok(result.scaleY > 1);
  assert.ok(result.scaleX < 1);
});

test('computeMagneticOffset clamps extreme offsets and respects reducedMotion', () => {
  const clamped = computeMagneticOffset({ x: 500, y: -500 }, { x: 100, y: 100 }, 0.3, 12);
  assert.deepEqual(clamped, { x: 12, y: -12 });

  const reduced = computeMagneticOffset({ x: 130, y: 120 }, { x: 100, y: 100 }, 0.3, 12, true);
  assert.deepEqual(reduced, { x: 0, y: 0 });
});

test('computeHeroMorphState smoothly hands off hero wordmark to navigation wordmark', () => {
  const start = computeHeroMorphState(0);
  assert.equal(start.heroNameOpacity, 1);
  assert.equal(start.heroNameScale, 1);
  assert.equal(start.navWordmarkOpacity, 0);

  const mid = computeHeroMorphState(0.5);
  assert.ok(mid.heroNameScale < 1 && mid.heroNameScale > 0.38);
  assert.ok(mid.navWordmarkOpacity > 0 && mid.navWordmarkOpacity < 1);

  const end = computeHeroMorphState(1);
  assert.equal(end.heroNameOpacity, 0);
  assert.equal(end.navWordmarkOpacity, 1);
  assert.equal(end.navWordmarkTranslateY, 0);
});

test('splitIntoWordTokens produces clean non-empty words', () => {
  assert.deepEqual(splitIntoWordTokens('  Signal   before\nscale.  '), ['Signal', 'before', 'scale.']);
  assert.deepEqual(splitIntoWordTokens('   '), []);
});

test('validateInquiryForm catches missing/invalid inputs and accepts valid briefs', () => {
  const invalid = validateInquiryForm({ name: 'A', email: 'not-an-email', message: 'Hi' });
  assert.ok(invalid.name);
  assert.ok(invalid.email);
  assert.ok(invalid.message);

  const valid = validateInquiryForm({
    name: 'Amina Tariq',
    email: 'amina@northline.example',
    company: 'Northline',
    message: 'Looking to audit our Meta CAPI and Google Ads bidding model for Q2.',
  });
  assert.deepEqual(valid, {});
});

test('buildMailtoLink encodes recipient, subject, company, and body safely', () => {
  const link = buildMailtoLink('shayanakhss2018@gmail.com', {
    name: 'Amina Tariq',
    email: 'amina@northline.example',
    company: 'Northline',
    message: 'Need attribution and paid media support.',
  });
  assert.ok(link.startsWith('mailto:shayanakhss2018@gmail.com?'));
  assert.ok(link.includes('subject=Growth%20inquiry%20from%20Amina%20Tariq%20(Northline)'));
  assert.ok(link.includes('Need%20attribution%20and%20paid%20media%20support.'));
});
