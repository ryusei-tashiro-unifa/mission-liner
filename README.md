# Mission Liner 2

幼児向けの行動切り替え支援Webアプリです。  
「あと○分」という抽象的な時間の説明を、新幹線の運行体験に変換し、親子の行動切り替えをスムーズにすることを目的にしています。

## アプリ概要

- Start画面で `1ぷん / 3ぷん / 5ぷん / 10ぷん` を選択
- Running画面で新幹線が進行し、時間経過を視覚的に表現
- Finish画面で達成体験を表示し、`もういちど` で再開
- 実運用フィードバックをもとに、音演出（出発・走行・到着）を段階追加

## 技術スタック

- React
- Vite
- Tailwind CSS
- Lucide React

## セットアップ

前提:
- Node.js 18 以上
- npm

```bash
npm install
```

## 開発サーバー起動

```bash
npm run dev
```

起動後、通常は `http://localhost:5173` で確認できます。

## ビルド

```bash
npm run build
```

ビルド成果物は `dist/` に出力されます。

## プレビュー

```bash
npm run preview
```

## Lint

```bash
npm run lint
```

## ディレクトリ構成（主要）

```text
.
├─ Docs/                 # 企画・要件・運用ドキュメント
├─ src/
│  ├─ App.jsx            # 画面遷移とタイマー制御の中心
│  ├─ index.css
│  └─ components/
│     └─ ShinkansenTrain.jsx
└─ v0-export/            # v0出力（Git管理対象外）
```

## 関連ドキュメント

- `Docs/01_企画書.md`
- `Docs/02_要件定義書.md`
- `Docs/07_アプリケーション仕様書.md`
- `Docs/08_実利用フィードバックと仮説検証ログ.md`
