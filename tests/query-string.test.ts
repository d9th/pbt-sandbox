import { test } from '@fast-check/vitest';
import * as fc from 'fast-check';
import { expect } from 'vitest';

// 区切り文字や空白、同じキーの繰り返しも試す。
const key = fc.constantFrom('q', 'tag', '');
const value = fc.oneof(fc.string(), fc.constantFrom('a&b', 'x=y', 'C++', '東京 駅'));
const entries = fc.array(fc.tuple(key, value));

test.prop([entries], { numRuns: 100 })(
  'クエリ文字列に変換して読み戻すと、キーと値の組が元の順序で残る',
  (pairs) => {
    const query = new URLSearchParams(pairs).toString();
    const restored = new URLSearchParams(query);
    expect([...restored]).toEqual(pairs);
  },
);
