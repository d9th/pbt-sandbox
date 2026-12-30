import { test } from '@fast-check/vitest';
import * as fc from 'fast-check';
import { expect } from 'vitest';

function binarySearch(sorted: number[], target: number): boolean {
  let left = 0;
  let right = sorted.length - 1;
  while (left <= right) {
    const mid = Math.floor((left + right) / 2);
    if (sorted[mid] === target) return true;
    if (sorted[mid] < target) {
      left = mid + 1;
    } else {
      right = mid - 1;
    }
  }
  return false;
}

const sortedNumbers = fc.array(fc.integer()).map((xs) => xs.sort((a, b) => a - b));

// 独立に整数を生成するだけでは、配列内の値を探すケースが少なくなる。
const searchCase = sortedNumbers.chain((sorted) => {
  const target = sorted.length === 0
    ? fc.integer()
    : fc.oneof(fc.integer(), fc.constantFrom(...sorted));
  return fc.record({ sorted: fc.constant(sorted), target });
});

test.prop([searchCase], { numRuns: 100 })(
  '昇順の配列では二分探索と includes の結果が一致する',
  ({ sorted, target }) => {
    expect(binarySearch(sorted, target)).toBe(sorted.includes(target));
  },
);
