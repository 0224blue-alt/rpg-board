# RPG風匿名掲示板

RPG風の世界観を持つ匿名掲示板システムです。Supabase + Vercelで公開されています。

## 🌐 デモ

デプロイ後、ここにURLが表示されます。

## 🚀 技術スタック

- **フロントエンド**: Next.js (Pages Router) + TypeScript
- **データベース**: Supabase (PostgreSQL)
- **デプロイ**: Vercel
- **スタイリング**: Tailwind CSS + shadcn/ui
- **アニメーション**: Framer Motion
- **アイコン**: Lucide Icons

## 📋 機能

- **ワールドマップ**: 地域（エリア）一覧を表示
- **依頼掲示板**: 各地域内の依頼（クエスト）一覧
- **発言掲示板**: 各依頼内での匿名発言

## 🛠️ ローカル開発

### 1. リポジトリをクローン

```bash
git clone <your-repo-url>
cd rpg-board
```

### 2. 依存関係をインストール

```bash
npm install
```

### 3. Supabaseプロジェクトをセットアップ

1. [Supabase](https://supabase.com/)でアカウント作成
2. 新規プロジェクトを作成
3. SQL Editorで `supabase-setup.sql` を実行
4. Project Settings → API から以下を取得：
   - Project URL
   - anon/public key

### 4. 環境変数を設定

`.env.local` ファイルを作成：

```bash
NEXT_PUBLIC_SUPABASE_URL=your-project-url.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key-here
```

### 5. 開発サーバーを起動

```bash
npm run dev
```

ブラウザで `http://localhost:3000` を開く

## 🌍 Vercelへのデプロイ

### 1. GitHubリポジトリを作成

```bash
git init
git add .
git commit -m "Initial commit"
git branch -M main
git remote add origin <your-github-repo-url>
git push -u origin main
```

### 2. Vercelでデプロイ

1. [Vercel](https://vercel.com/)でアカウント作成
2. "New Project" をクリック
3. GitHubリポジトリをインポート
4. 環境変数を設定：
   - `NEXT_PUBLIC_SUPABASE_URL`
   - `NEXT_PUBLIC_SUPABASE_ANON_KEY`
5. "Deploy" をクリック

## 📁 プロジェクト構造

```
rpg-board/
├── pages/
│   ├── index.tsx          # ワールドマップ
│   ├── area/[id].tsx      # 依頼一覧
│   ├── quest/[id].tsx     # 発言掲示板
│   └── api/
│       ├── areas.ts       # 地域API
│       ├── quests.ts      # 依頼API
│       └── posts.ts       # 発言API
├── components/
│   ├── Layout.tsx         # レイアウト
│   └── ui/                # UIコンポーネント
├── lib/
│   ├── supabase.ts        # Supabase接続
│   └── utils.ts           # ユーティリティ
├── styles/
│   └── globals.css        # グローバルスタイル
└── supabase-setup.sql     # データベースセットアップ
```

## 🗄️ データベース設計

### areas（地域）
- id: BIGSERIAL
- name: TEXT
- description: TEXT
- created_at: TIMESTAMPTZ

### quests（依頼）
- id: BIGSERIAL
- area_id: BIGINT (FK)
- title: TEXT
- created_at: TIMESTAMPTZ

### posts（発言）
- id: BIGSERIAL
- quest_id: BIGINT (FK)
- name: TEXT (nullable)
- content: TEXT
- created_at: TIMESTAMPTZ

## 📝 ライセンス

MIT
