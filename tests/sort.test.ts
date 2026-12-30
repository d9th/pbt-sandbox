import { test } from '@fast-check/vitest';
import * as fc from 'fast-check';
import { expect } from 'vitest';

// 値の範囲を狭めて、同じ数が何度も現れやすくする。
const numbers = fc.array(fc.integer({ min: -20, max: 20 }));

function sortNumbers(values: number[]) {
  return [...values].sort((a, b) => a - b);
}

test.prop([numbers], { numRuns: 100 })(
  'ソート後は隣り合う要素が昇順に並ぶ',
  (values) => {
    const sorted = sortNumbers(values);
    for (let i = 1; i < sorted.length; i++) {
      expect(sorted[i - 1]).toBeLessThanOrEqual(sorted[i]);
    }
  },
);

test.prop([numbers], { numRuns: 100 })(
  'ソートしても各値の出現回数は変わらない',
  (values) => {
    const sorted = sortNumbers(values);
    expect(sorted).toHaveLength(values.length);
    for (const value of new Set(values)) {
      const matches = (n: number) => n === value;
      expect(sorted.filter(matches)).toHaveLength(values.filter(matches).length);
    }
  },
);
