# Vercel デプロイガイド

このガイドでは、VercelへのデプロイとWeb公開の手順を説明します。

## 前提条件

- GitHubアカウント
- Supabaseプロジェクトのセットアップ完了
- Supabase URL と anon key を取得済み

## ステップ1: GitHubリポジトリ作成

### 1.1 GitHubで新規リポジトリ作成

1. https://github.com/ にアクセス
2. 右上の "+" → "New repository" をクリック
3. 以下を入力：
   - **Repository name**: `rpg-board`
   - **Description**: RPG風匿名掲示板
   - **Public** を選択（公開リポジトリ）
4. "Create repository" をクリック

### 1.2 ローカルコードをプッシュ

ターミナルで以下を実行：

```bash
cd /Users/seito/Documents/antigravity/antigravity-03/rpg-board

# Gitリポジトリを初期化
git init

# すべてのファイルを追加
git add .

# 初回コミット
git commit -m "Initial commit: RPG bulletin board with Supabase"

# メインブランチに変更
git branch -M main

# GitHubリポジトリと接続（URLは自分のものに置き換え）
git remote add origin https://github.com/YOUR_USERNAME/rpg-board.git

# プッシュ
git push -u origin main
```

## ステップ2: Vercelアカウント作成

1. https://vercel.com/ にアクセス
2. "Start Deploying" をクリック
3. GitHubアカウントでサインアップ（推奨）
4. Vercelに GitHub へのアクセス権限を付与

## ステップ3: プロジェクトをインポート

1. Vercelダッシュボードで "Add New..." → "Project" をクリック
2. "Import Git Repository" セクションで `rpg-board` を選択
3. "Import" をクリック

## ステップ4: プロジェクト設定

### 4.1 基本設定

- **Project Name**: `rpg-board` （または任意の名前）
- **Framework Preset**: Next.js （自動検出されるはず）
- **Root Directory**: `./` （デフォルト）

### 4.2 環境変数を設定

"Environment Variables" セクションで以下を追加：

1. **Name**: `NEXT_PUBLIC_SUPABASE_URL`
   - **Value**: Supabaseの Project URL
   
2. **Name**: `NEXT_PUBLIC_SUPABASE_ANON_KEY`
   - **Value**: Supabaseの anon key

## ステップ5: デプロイ実行

1. "Deploy" ボタンをクリック
2. ビルドプロセスが開始されます（1-3分）
3. デプロイ完了を待つ

## ステップ6: 公開URLを確認

デプロイが完了すると：

1. **Congratulations!** 画面が表示されます
2. 公開URLが表示されます（例: `https://rpg-board-xxxxx.vercel.app`）
3. "Visit" ボタンをクリックして動作確認

## ステップ7: 動作確認

公開URLで以下をテスト：

1. ✅ ワールドマップが表示される
2. ✅ 4つの地域が表示される
3. ✅ 地域をクリックして依頼一覧に移動
4. ✅ 新しい依頼を作成できる
5. ✅ 依頼をクリックして掲示板に移動
6. ✅ 匿名で投稿できる

## 自動デプロイ設定

Vercelは自動的に以下を設定します：

- **mainブランチへのpush** → 自動デプロイ
- **Pull Request作成** → プレビューデプロイ

コードを更新する場合：

```bash
git add .
git commit -m "Update: 機能追加"
git push
```

数分後、自動的に本番環境に反映されます！

## カスタムドメイン設定（オプション）

独自ドメインを使いたい場合：

1. Vercelプロジェクト設定 → "Domains" タブ
2. カスタムドメインを追加
3. DNSレコードを設定

## 完了！

これでWeb公開が完了しました。URLを共有して、誰でもアクセスできるようになります！

🎮 **公開URL**: `https://rpg-board-xxxxx.vercel.app`
