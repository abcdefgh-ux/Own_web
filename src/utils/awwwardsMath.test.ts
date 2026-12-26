import test from 'node:test';
import assert from 'node:assert/strict';
import {
  computeScrollSkew,
  computeTiltTransform,
  easeOutExpo,
  formatRolledMetric,
  parseMetricValue,
} from './awwwardsMath';

test('computeScrollSkew clamps extreme velocity and preserves sign', () => {
  assert.equal(computeScrollSkew(0), 0);
  assert.ok(computeScrollSkew(250) > 0);
  assert.ok(computeScrollSkew(-250) < 0);
  assert.equal(computeScrollSkew(99999, 0.01, 6), 6);
  assert.equal(computeScrollSkew(-99999, 0.01, 6), -6);
});

test('computeTiltTransform computes bounded 3D rotation and glare hotspot', () => {
  const center = computeTiltTransform(0.5, 0.5, 8);
  assert.deepEqual(center, { rotateX: 0, rotateY: 0, glareX: 50, glareY: 50 });

  const corner = computeTiltTransform(1, 0, 8);
  assert.equal(corner.rotateX, 8);
  assert.equal(corner.rotateY, 8);
  assert.equal(corner.glareX, 100);
  assert.equal(corner.glareY, 0);

  const reduced = computeTiltTransform(1, 0, 8, true);
  assert.deepEqual(reduced, { rotateX: 0, rotateY: 0, glareX: 50, glareY: 50 });
});

test('easeOutExpo and metric counter formatter handle decimal, negative, and non-numeric strings', () => {
  assert.equal(easeOutExpo(0), 0);
  assert.equal(easeOutExpo(1), 1);
  assert.ok(easeOutExpo(0.5) > 0.9);

  assert.deepEqual(parseMetricValue('4.1×'), {
    prefix: '',
    target: 4.1,
    decimals: 1,
    suffix: '×',
  });
  assert.deepEqual(parseMetricValue('−38%'), {
    prefix: '−',
    target: 38,
    decimals: 0,
    suffix: '%',
  });
  assert.equal(parseMetricValue('24/7')?.target, 24);
  assert.equal(formatRolledMetric('4.1×', 0), '0.0×');
  assert.equal(formatRolledMetric('4.1×', 1), '4.1×');
  assert.equal(formatRolledMetric('−38%', 1), '−38%');
  assert.equal(formatRolledMetric('LIVE', 0.5), 'LIVE');
});
