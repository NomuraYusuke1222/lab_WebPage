# 修正内容の解説 (Walkthrough)

## 概要
Next.js (App Router), Tailwind CSS (v4), TypeScript を使用した企業サイトの雛形を作成しました。GitHub Pages へのデプロイを想定し、静的エクスポート (`output: 'export'`) とサブディレクトリ対応 (`basePath`) を実装しています。

## 主な変更点

### 1. プロジェクト構造
- `src/app/`: ページコンポーネント (`page.tsx`, `layout.tsx`)
- `src/components/`: 再利用可能なコンポーネント (`ui/`, `layout/`)
- `src/lib/`: ユーティリティ関数 (`utils.ts`)
- `public/`: 静的画像など

### 2. デザイン (Tailwind CSS v4)
- **カラーテーマ**: Shadcn UI 互換のCSS変数を `globals.css` に定義し、ダークモードにも対応可能な基盤を作成しました。
- **フォント**: `Inter` フォントを使用し、日本語はシステムフォントと調和するように設定。
- **アニメーション**: 基本的なホバーエフェクトとスクロール連動の下地を実装。

### 3. コンポーネント
- **Layout**: ヘッダーとフッターを含む共通レイアウト。
- **Header**: レスポンシブ対応のナビゲーションバー。
- **Button**: バリエーション（primary, outline, ghost）を持つ汎用ボタン。

### 4. ページ
- **Top (/)**: ヒーローセクション、特徴紹介、ニュース一覧。
- **About (/about)**: 会社概要、ミッション。
- **Contact (/contact)**: お問い合わせフォーム（モックアップ）。

## 確認済みの内容
- `npm run build` によるビルド成功。
- 静的ファイルの生成 (`out/` ディレクトリ)。
- TypeScript コンパイルエラーの解消。

## 次のステップ (ユーザー側)
1. **リポジトリへのプッシュ**: GitHubにリポジトリを作成し、コードをプッシュしてください。
2. **GitHub Pages の設定**:
   - Settings > Pages > Source を `gh-pages` ブランチに設定（ワークフロー設定後）。
   - または、Settings > Actions > General > Workflow permissions で GITHUB_TOKEN に書き込み権限を付与し、以下のワークフロー・ファイルを利用。
3. **環境変数の設定**:
   - `next.config.ts` の `basePath` に対応するため、必要に応じて `.env` ファイル等の調整。（現在は `process.env.NEXT_PUBLIC_BASE_PATH` を参照）

## デプロイ用ワークフロー例 (`.github/workflows/deploy.yml`)
まだ作成していない場合は、以下のファイルを作成してプッシュしてください。

```yaml
name: Deploy to GitHub Pages

on:
  push:
    branches: ["main"]

permissions:
  contents: read
  pages: write
  id-token: write

concurrency:
  group: "pages"
  cancel-in-progress: false

jobs:
  build:
    runs-on: ubuntu-latest
    steps:
      - name: Checkout
        uses: actions/checkout@v4
      - name: Setup Node
        uses: actions/setup-node@v4
        with:
          node-version: "20"
          cache: "npm"
      - name: Install dependencies
        run: npm ci
      - name: Build
        run: npm run build
        env:
          # リポジトリ名を設定 (例: /my-repo)
          NEXT_PUBLIC_BASE_PATH: /${{ github.event.repository.name }}
      - name: Upload artifact
        uses: actions/upload-pages-artifact@v3
        with:
          path: ./out

  deploy:
    environment:
      name: github-pages
      url: ${{ steps.deployment.outputs.page_url }}
    runs-on: ubuntu-latest
    needs: build
    steps:
      - name: Deploy to GitHub Pages
        id: deployment
        uses: actions/deploy-pages@v4
```
