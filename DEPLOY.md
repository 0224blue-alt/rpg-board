# 🎮 RPG風匿名掲示板 - デプロイ完全ガイド

このプロジェクトをWeb公開するための完全なステップバイステップガイドです。

## 📋 必要なもの

すべて無料で利用できます：

1. ✅ **Supabaseアカウント** - データベース
2. ✅ **GitHubアカウント** - コード管理
3. ✅ **Vercelアカウント** - ホスティング

---

## 🚀 デプロイ手順（3ステップ）

### ステップ1: Supabaseセットアップ ⏱️ 5分

詳細は [`SUPABASE_SETUP.md`](./SUPABASE_SETUP.md) を参照

**クイックスタート：**

1. https://supabase.com/ でアカウント作成
2. 新規プロジェクト作成（Region: Tokyo推奨）
3. SQL Editorで `supabase-setup.sql` を実行
4. Project Settings → API から以下を取得：
   - `NEXT_PUBLIC_SUPABASE_URL`
   - `NEXT_PUBLIC_SUPABASE_ANON_KEY`

---

### ステップ2: GitHubにプッシュ ⏱️ 3分

詳細は [`VERCEL_DEPLOY.md`](./VERCEL_DEPLOY.md) を参照

**クイックスタート：**

```bash
# GitHubで新規リポジトリ作成後

cd /Users/seito/Documents/antigravity/antigravity-03/rpg-board

# すでにgit initは完了しているので、リモートを追加
git remote add origin https://github.com/YOUR_USERNAME/rpg-board.git

# プッシュ
git push -u origin main
```

---

### ステップ3: Vercelでデプロイ ⏱️ 5分

詳細は [`VERCEL_DEPLOY.md`](./VERCEL_DEPLOY.md) を参照

**クイックスタート：**

1. https://vercel.com/ でアカウント作成（GitHubでサインアップ）
2. "New Project" → GitHubリポジトリ `rpg-board` をインポート
3. 環境変数を設定：
   - `NEXT_PUBLIC_SUPABASE_URL`: Supabaseから取得した値
   - `NEXT_PUBLIC_SUPABASE_ANON_KEY`: Supabaseから取得した値
4. "Deploy" をクリック
5. 完了！公開URLが発行されます

---

## ✅ デプロイ完了後の確認

公開URLにアクセスして以下をテスト：

- [ ] ワールドマップが表示される
- [ ] 4つの地域（始まりの村、霧の森、古代遺跡、商業都市）が表示される
- [ ] 地域をクリックして依頼一覧に移動できる
- [ ] 新しい依頼を作成できる
- [ ] 依頼をクリックして掲示板に移動できる
- [ ] 匿名で投稿できる（名前なしで「名もなき冒険者」と表示される）
- [ ] ページをリロードしてもデータが保持される

---

## 🔄 更新方法

コードを更新した場合：

```bash
git add .
git commit -m "Update: 機能追加"
git push
```

Vercelが自動的に検知して再デプロイします（1-3分）。

---

## 🎯 公開URL

デプロイ完了後、以下のようなURLが発行されます：

```
https://rpg-board-xxxxx.vercel.app
```

このURLを共有すれば、誰でもアクセスできます！

---

## 📚 詳細ドキュメント

- [Supabaseセットアップ詳細](./SUPABASE_SETUP.md)
- [Vercelデプロイ詳細](./VERCEL_DEPLOY.md)
- [README](./README.md)

---

## ❓ トラブルシューティング

### デプロイエラーが出る

- 環境変数が正しく設定されているか確認
- Supabase URLとキーが正しいか確認

### データが表示されない

- Supabaseで `supabase-setup.sql` が正しく実行されたか確認
- Table Editorで `areas` テーブルにデータがあるか確認

### ビルドエラー

- `package.json` の依存関係が正しいか確認
- Node.jsバージョンが18以上か確認（Vercelは自動的に最新を使用）

---

## 🎉 完了！

これでRPG風匿名掲示板がWeb公開されました！

URLを友達に共有して、一緒に使ってみましょう！
