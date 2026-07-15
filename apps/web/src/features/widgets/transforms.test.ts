import { describe, expect, it } from 'vitest';
import { flattenHierarchy, toTemporalSeries } from './transforms';

describe('widget data transforms', () => {
  it('sorts ISO-8601 temporal points chronologically', () => {
    const result = toTemporalSeries({ kind: 'temporal', points: [
      { timestamp: '2026-01-01T12:00:00.000Z', value: 2 },
      { timestamp: '2026-01-01T10:00:00.000Z', value: 1 }
    ]});
    expect(result.map(point => point.value)).toEqual([1, 2]);
  });

  it('flattens nested hierarchy leaves with their complete path', () => {
    const result = flattenHierarchy({ name: 'Root', children: [{ name: 'A', children: [{ name: 'Leaf', value: 12 }] }] });
    expect(result).toEqual([{ name: 'Leaf', fullPath: 'Root / A / Leaf', value: 12 }]);
  });
});
