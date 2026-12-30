# pbt-sandbox

[![CI（main）](https://github.com/d9th/pbt-sandbox/actions/workflows/ci.yml/badge.svg?branch=main&event=push)](https://github.com/d9th/pbt-sandbox/actions/workflows/ci.yml)

TypeScript（strict モード、ESM）と Vitest、fast-check、@fast-check/vitest を使って、プロパティベーステストを学ぶプロジェクトです。

## はじめ方

Node.js 24 と npm を用意し、プロジェクトのルートで次のコマンドを実行します。

```sh
npm ci
npm test
```

| コマンド               | 動作                                                                        |
| ---------------------- | --------------------------------------------------------------------------- |
| `npm test`             | テストを一度実行して終了します。                                            |
| `npm run test:watch`   | ファイルの変更を監視してテストを再実行します。終了するには `q` を押します。 |
| `npm run typecheck`    | JavaScript を出力せずに型をチェックします。                                 |
| `npm run format`       | Oxfmt でファイルを整形して保存します。                                      |
| `npm run format:check` | ファイルを書き換えずに、整形が必要な箇所があるか確認します。                |
| `npm run lint`         | Oxlint でコードを検査します。警告がある場合も失敗します。                   |
| `npm run lint:fix`     | Oxlint で自動修正できる問題を修正します。                                   |

## GitHub Actions による自動検証（CI）

PR を作成・再オープンしたとき、PR にコミットを追加したとき、または `main` にプッシュしたときに、[CI ワークフロー](.github/workflows/ci.yml) が実行されます。冒頭のバッジは `main` へのプッシュ時の結果を示します。

Ubuntu、Windows、macOS の各環境で Node.js 24 を使い、次の順に検証します。

1. `npm ci` で `package-lock.json` に従って依存関係をインストールします。
2. `npm run format:check` で整形漏れをチェックします。
3. `npm run lint` でコードを静的解析します。
4. `npm run typecheck` で TypeScript の型をチェックします。
5. `npm test` でプロパティベーステストを実行します。

OS ごとに必要なパッケージが異なるため、3 つの環境で同じ手順を実行します。npm がダウンロードしたファイルをキャッシュし、`node_modules` は毎回作り直します。

## チュートリアル

第2節から第4節の練習では、コードを一時的に変更して失敗の原因を調べます。次の節に進む前に変更を戻してください。特定のファイルだけを試すには、たとえば `npm run test:watch -- tests/sort.test.ts` を使います。

### 1. 整数の加算で可換性を確かめる

[テストコード](tests/addition.test.ts) では、整数の組 `a` と `b` について、足す順序を入れ替えても `a + b === b + a` が成り立つかを調べます。このように、さまざまな入力に対して成り立つはずの性質をプロパティと呼びます。

- 2 つの `fc.integer()` が、負の数やゼロを含む符号付き 32 ビット整数の範囲から、それぞれの入力を生成します。
- `test.prop` が生成した値をテスト関数に渡し、`expect(a + b).toBe(b + a)` で左右の和を比較します。
- `numRuns: 100` を指定しているので、Vitest の結果に表示される 1 件のテストで、成功時には 100 組の入力を検証します。

### 2. ソートの正しさを複数の性質で確かめる

[ソートのテスト](tests/sort.test.ts) では、まず「隣り合う要素が昇順に並ぶ」ことを調べます。ところが、常に空配列を返す実装でも、比較する要素がないのでこのテストは通ります。そこで「各値の出現回数が変わらない」という性質も確かめます。

`fc.array` の要素を −20 から 20 までの整数に絞ると、重複を含む配列が生成されやすくなります。

**練習問題**　`sortNumbers` の `[...values]` を `[...new Set(values)]` に変えてみましょう。入力が `[-7, -7]` のとき、どちらのテストが失敗するでしょうか。

### 3. クエリ文字列の往復変換で情報の欠落を見つける

[クエリ文字列のテスト](tests/query-string.test.ts) では、`fc.tuple` でキーと値の組を作り、`fc.array` で組の配列を生成します。これを `URLSearchParams` で文字列に変換してから読み戻し、元の配列と比較します。こうすると、エンコード後の文字列を一つずつ予想せずに、値や順序が保たれたかを確認できます。

`fc.oneof` で任意の文字列と、`C++` や `a&b` などの具体例を混ぜています。自動生成だけでは出にくい入力を試す工夫です。

**練習問題**　`new URLSearchParams(pairs)` を `new URLSearchParams(Object.fromEntries(pairs))` に変えてみましょう。`tag=red&tag=blue` のようにキーが重複すると、どの段階で値が失われるでしょうか。

### 4. 二分探索を単純な実装と照合する

[二分探索のテスト](tests/binary-search.test.ts) では、探索対象が配列に含まれるかを組み込みの `includes` でも調べ、結果を比較します。ここでのポイントは入力の作り方です。

- `map` で生成した配列を昇順に並べ、二分探索の前提を満たします。
- `chain` で配列に応じて探索対象の生成方法を変えます。空でないときは任意の整数に加え、配列内から選んだ値も試します。両方を独立に生成すると、ほとんどが「見つからない」ケースになるためです。

**練習問題**　ループ条件を `left <= right` から `left < right` に変えてみましょう。実際に得られた反例の一つは `{ sorted: [0], target: 0 }` です。最初の `left` と `right` の値を書き出すと、なぜ見落とすかが分かります。
