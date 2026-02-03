-- RPG風匿名掲示板 - Supabase Database Setup
-- このSQLをSupabaseのSQL Editorで実行してください

-- 1. areas テーブル作成
CREATE TABLE IF NOT EXISTS areas (
  id BIGSERIAL PRIMARY KEY,
  name TEXT NOT NULL,
  description TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 2. quests テーブル作成
CREATE TABLE IF NOT EXISTS quests (
  id BIGSERIAL PRIMARY KEY,
  area_id BIGINT NOT NULL REFERENCES areas(id) ON DELETE CASCADE,
  title TEXT NOT NULL,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 3. posts テーブル作成
CREATE TABLE IF NOT EXISTS posts (
  id BIGSERIAL PRIMARY KEY,
  quest_id BIGINT NOT NULL REFERENCES quests(id) ON DELETE CASCADE,
  name TEXT,
  content TEXT NOT NULL,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 4. インデックス作成（パフォーマンス向上）
CREATE INDEX IF NOT EXISTS idx_quests_area_id ON quests(area_id);
CREATE INDEX IF NOT EXISTS idx_posts_quest_id ON posts(quest_id);

-- 5. 初期データ挿入
INSERT INTO areas (name, description) VALUES
  ('始まりの村', '冒険者たちが集う平和な村。ここから全ての物語が始まる。'),
  ('霧の森', '深い霧に包まれた神秘的な森。多くの謎が眠っている。'),
  ('古代遺跡', '失われた文明の痕跡が残る遺跡。危険だが貴重な情報が得られるかもしれない。'),
  ('商業都市', '活気に満ちた交易の中心地。様々な情報が行き交う。')
ON CONFLICT DO NOTHING;

-- 6. Row Level Security (RLS) を有効化
ALTER TABLE areas ENABLE ROW LEVEL SECURITY;
ALTER TABLE quests ENABLE ROW LEVEL SECURITY;
ALTER TABLE posts ENABLE ROW LEVEL SECURITY;

-- 7. 誰でも読み取り可能なポリシー
CREATE POLICY "Allow public read access on areas" ON areas FOR SELECT USING (true);
CREATE POLICY "Allow public read access on quests" ON quests FOR SELECT USING (true);
CREATE POLICY "Allow public read access on posts" ON posts FOR SELECT USING (true);

-- 8. 誰でも挿入可能なポリシー（匿名掲示板のため）
CREATE POLICY "Allow public insert on areas" ON areas FOR INSERT WITH CHECK (true);
CREATE POLICY "Allow public insert on quests" ON quests FOR INSERT WITH CHECK (true);
CREATE POLICY "Allow public insert on posts" ON posts FOR INSERT WITH CHECK (true);

-- セットアップ完了！
-- 次のステップ：
-- 1. Project Settings → API から URL と anon key を取得
-- 2. .env.local ファイルに設定
