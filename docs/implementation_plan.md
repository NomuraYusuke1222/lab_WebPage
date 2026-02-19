# 実装計画書: 企業サイト雛形 (Next.js + Tailwind + GitHub Pages)

## 目的
Next.js と Tailwind CSS を使用し、モダンでプレミアムなデザインの企業サイト雛形を作成する。
GitHub Pages をステージング環境として利用するため、静的エクスポート (`output: 'export'`) に対応させる。

## 技術スタック
- **Framework**: Next.js 14+ (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Deployment**: GitHub Pages (Static Export)
- **CI/CD**: GitHub Actions

## デザイン方針
- **Rich Aesthetics**: 洗練された色彩、グラデーション、ガラスモーフィズムを取り入れる。
- **Typography**: Google Fonts (Inter, Noto Sans JP など) を使用し、可読性と高級感を両立。
- **Animations**: マイクロインタラクションとスクロールアニメーション (Framer Motion 等の導入も検討するが、まずは CSS/Tailwind で軽量に実装)。

## 実装詳細

### 1. プロジェクト設定
- `next.config.js`:
  - `output: 'export'`
  - `images: { unoptimized: true }` (GitHub Pages では Next.js の画像最適化サーバー機能が使えないため)
  - `basePath`: 環境変数 `process.env.contentBasePath` (GitHub Pages のサブディレクトリ対策)

### 2. ディレクトリ構造 (予定)
```
/
├── app/
│   ├── layout.tsx      # ルートレイアウト (Header, Footer)
│   ├── page.tsx        # トップページ
│   ├── about/          # 会社概要
│   └── contact/        # お問い合わせ
├── components/
│   ├── ui/             # 汎用 UI コンポーネント (Button, Card)
│   └── layout/         # Header, Footer
├── public/             # 静的アセット
└── docs/               # ドキュメント (本ファイル含む)
```

### 3. コンポーネント設計
- **Header**: レスポンシブ対応のナビゲーション。
- **Footer**: サイトマップ、著作権表示、SNSリンク。
- **Button**: プライマリ、セカンダリ、アウトラインなどのバリエーション。ホバーエフェクト付き。
- **Card**: サービス紹介やニュース記事用のカードコンポーネント。

### 4. ページ構成
- **Home (/)**:
  - ヒーローセクション（印象的なキャッチコピーとビジュアル）
  - 特徴・サービス紹介（3カラムレイアウト）
  - 最新ニュース（リスト形式）
- **About (/about)**:
  - 企業理念
  - 会社概要テーブル
- **Contact (/contact)**:
  - 問い合わせフォーム（今回は静的サイトのため、Google Forms へのリンクか、mailto リンク、あるいは Formspree 等の外部サービス利用を想定したモックアップ）

## デプロイフロー (GitHub Actions)
1. `main` ブランチへの push をトリガー。
2. `npm run build` を実行。
3. `out` ディレクトリの内容を `gh-pages` ブランチへデプロイ。

## 決定事項 (User Approved)
- **GitHub Pages URL**: 独自ドメインなし (`username.github.io/repo-name`)。`basePath` 設定が必要。
- **お問い合わせフォーム**: モックアップのみ実装。バックエンド接続なし。



