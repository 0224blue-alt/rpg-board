# Supabase セットアップガイド

このガイドでは、Supabaseプロジェクトのセットアップ手順を説明します。

## ステップ1: Supabaseアカウント作成

1. https://supabase.com/ にアクセス
2. "Start your project" をクリック
3. GitHubアカウントでサインアップ（推奨）

## ステップ2: 新規プロジェクト作成

1. ダッシュボードで "New Project" をクリック
2. 以下を入力：
   - **Name**: `rpg-board` （任意の名前）
   - **Database Password**: 強力なパスワードを設定（保存しておく）
   - **Region**: `Northeast Asia (Tokyo)` （日本に近いリージョン）
   - **Pricing Plan**: Free（無料プラン）
3. "Create new project" をクリック
4. プロジェクトの準備が完了するまで1-2分待つ

## ステップ3: データベーステーブル作成

1. 左サイドバーから **SQL Editor** を選択
2. "New query" をクリック
3. `supabase-setup.sql` ファイルの内容をコピー＆ペースト
4. "Run" ボタンをクリックして実行
5. 成功メッセージが表示されることを確認

## ステップ4: API認証情報を取得

1. 左サイドバーから **Project Settings** (歯車アイコン) を選択
2. **API** タブをクリック
3. 以下の2つをコピー：
   - **Project URL** (例: `https://xxxxx.supabase.co`)
   - **anon public** key (長い文字列)

## ステップ5: 環境変数を設定

プロジェクトのルートディレクトリに `.env.local` ファイルを作成：

```bash
NEXT_PUBLIC_SUPABASE_URL=https://xxxxx.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
```

**重要**: 実際の値に置き換えてください！

## ステップ6: データ確認

1. 左サイドバーから **Table Editor** を選択
2. `areas` テーブルを選択
3. 4つの地域が挿入されていることを確認：
   - 始まりの村
   - 霧の森
   - 古代遺跡
   - 商業都市

## 完了！

これでSupabaseのセットアップは完了です。次は：

```bash
npm install
npm run dev
```

でローカル開発サーバーを起動してテストしてください。
