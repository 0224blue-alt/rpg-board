#!/bin/bash

# RPG風匿名掲示板 - セットアップスクリプト

echo "🎮 RPG風匿名掲示板のセットアップを開始します..."
echo ""

# Node.jsのバージョン確認
echo "📦 Node.jsのバージョンを確認中..."
node --version
npm --version
echo ""

# 依存関係のインストール
echo "📥 依存関係をインストール中..."
npm install
echo ""

echo "✅ セットアップ完了！"
echo ""
echo "🚀 開発サーバーを起動するには以下のコマンドを実行してください："
echo "   npm run dev"
echo ""
echo "📱 ブラウザで以下のURLを開いてください："
echo "   http://localhost:3000"
