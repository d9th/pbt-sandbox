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

## 整数の加算で可換性を確かめる

[テストコード](tests/addition.test.ts) では、整数の組 `a` と `b` について、足す順序を入れ替えても `a + b === b + a` が成り立つかを調べます。このように、さまざまな入力に対して成り立つはずの性質をプロパティと呼びます。

- 2 つの `fc.integer()` が、負の数やゼロを含む符号付き 32 ビット整数の範囲から、それぞれの入力を生成します。
- `test.prop` が生成した値をテスト関数に渡し、`expect(a + b).toBe(b + a)` で左右の和を比較します。
- `numRuns: 100` を指定しているので、Vitest の結果に表示される 1 件のテストで、成功時には 100 組の入力を検証します。
