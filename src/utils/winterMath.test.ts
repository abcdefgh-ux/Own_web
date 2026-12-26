import test from 'node:test';
import assert from 'node:assert/strict';
import {
  computeCrackSegments,
  createSnowflakes,
  stepSnowflake,
} from './winterMath';

test('createSnowflakes generates deterministic layered particles inside viewport bounds', () => {
  const a = createSnowflakes(24, 1440, 900, 99);
  const b = createSnowflakes(24, 1440, 900, 99);
  assert.equal(a.length, 24);
  assert.deepEqual(a, b);
  for (const flake of a) {
    assert.ok(flake.x >= 0 && flake.x <= 1440);
    assert.ok(flake.y >= 0 && flake.y <= 900);
    assert.ok(flake.layer === 0 || flake.layer === 1 || flake.layer === 2);
  }
});

test('stepSnowflake moves flake downward, wraps at bottom edge, and reacts to cursor breeze', () => {
  const flake = {
    x: 100,
    y: 899,
    radius: 2,
    speedY: 40,
    driftPhase: 0,
    driftAmp: 10,
    driftSpeed: 1,
    opacity: 0.5,
    layer: 2 as const,
  };

  const wrapped = stepSnowflake({ ...flake, y: 903 }, 0.08, 800, 900, 0, 0, null);
  assert.ok(wrapped.y < 10, 'flake crossing bottom edge should wrap back to top');

  const centerFlake = { ...flake, x: 200, y: 200 };
  const blownRight = stepSnowflake(centerFlake, 0.05, 800, 900, 0, 0, { x: 180, y: 200 });
  const calm = stepSnowflake(centerFlake, 0.05, 800, 900, 0, 0, null);
  assert.ok(blownRight.x > calm.x, 'cursor to the left should nudge nearby flake right');
});

test('computeCrackSegments generates radiating crystalline branches from origin', () => {
  const segments = computeCrackSegments(120, 80, 42, 5, 60);
  assert.ok(segments.length >= 5);
  assert.ok(segments.some((s) => s.points[0].x === 120 && s.points[0].y === 80));
  for (const seg of segments) {
    assert.ok(seg.points.length >= 2);
    assert.ok(seg.opacity > 0 && seg.opacity <= 1);
  }
});
