import { test } from '@fast-check/vitest';
import * as fc from 'fast-check';
import { expect } from 'vitest';

test.prop([fc.integer(), fc.integer()], { numRuns: 100 })(
  '整数の加算は順序を入れ替えても結果が変わらない',
  (a, b) => {
    expect(a + b).toBe(b + a);
  },
);
