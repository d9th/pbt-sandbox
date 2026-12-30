# pbt-sandbox

[![CI（main）](https://github.com/d9th/pbt-sandbox/actions/workflows/ci.yml/badge.svg?branch=main&event=push)](https://github.com/d9th/pbt-sandbox/actions/workflows/ci.yml)

TypeScript（strict モード、ESM）と Vitest、fast-check、@fast-check/vitest を使って、プロパティベーステストを学ぶプロジェクトです。

## はじめ方

Node.js 24 と npm を用意し、プロジェクトのルートで次のコマンドを実行します。

```sh
npm ci
npm test
```

| コマンド | 動作 |
| --- | --- |
| `npm test` | テストを一度実行して終了します。 |
| `npm run test:watch` | ファイルの変更を監視してテストを再実行します。終了するには `q` を押します。 |
| `npm run typecheck` | JavaScript を出力せずに型をチェックします。 |

## GitHub Actions による自動検証（CI）

PR を作成・再オープンしたとき、PR にコミットを追加したとき、または `main` にプッシュしたときに、[CI ワークフロー](.github/workflows/ci.yml) が実行されます。冒頭のバッジは `main` へのプッシュ時の結果を示します。

Ubuntu、Windows、macOS の各環境で Node.js 24 を使い、次の順に検証します。

1. `npm ci` で `package-lock.json` に従って依存関係をインストールします。
2. `npm run typecheck` で TypeScript の型をチェックします。
3. `npm test` でプロパティベーステストを実行します。

OS ごとに必要なパッケージが異なるため、3 つの環境で同じ手順を実行します。npm がダウンロードしたファイルをキャッシュし、`node_modules` は毎回作り直します。

## 整数の加算で可換性を確かめる

[テストコード](tests/addition.test.ts) では、整数の組 `a` と `b` について、足す順序を入れ替えても `a + b === b + a` が成り立つかを調べます。このように、さまざまな入力に対して成り立つはずの性質をプロパティと呼びます。

- 2 つの `fc.integer()` が、負の数やゼロを含む符号付き 32 ビット整数の範囲から、それぞれの入力を生成します。
- `test.prop` が生成した値をテスト関数に渡し、`expect(a + b).toBe(b + a)` で左右の和を比較します。
- `numRuns: 100` を指定しているので、Vitest の結果に表示される 1 件のテストで、成功時には 100 組の入力を検証します。

## 練習問題

`npm run test:watch` を起動して、比較式を `expect(a - b).toBe(b - a)` に変更し、保存してみましょう。引き算では順序を入れ替えると結果が変わることがあります。

失敗したら、出力の `Counterexample` にある 2 つの値を式に代入してみてください。fast-check は失敗を再現できる範囲で入力を小さくし、原因を調べやすい反例を探します。確認後は両方の演算子を `+` に戻し、テストが成功することを確かめましょう。
