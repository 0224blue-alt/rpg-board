import { useState, useEffect } from "react";
import { useRouter } from "next/router";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowLeft, MessageSquare } from "lucide-react";
import Layout from "@/components/Layout";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Separator } from "@/components/ui/separator";

interface Post {
    id: number;
    quest_id: number;
    name: string | null;
    content: string;
    created_at: string;
}

interface Quest {
    id: number;
    area_id: number;
    title: string;
    created_at: string;
}

export default function QuestPage() {
    const router = useRouter();
    const { id } = router.query;
    const [quest, setQuest] = useState<Quest | null>(null);
    const [posts, setPosts] = useState<Post[]>([]);
    const [newPostName, setNewPostName] = useState("");
    const [newPostContent, setNewPostContent] = useState("");
    const [loading, setLoading] = useState(true);
    const [submitting, setSubmitting] = useState(false);

    useEffect(() => {
        if (id) {
            fetchQuestAndPosts();
        }
    }, [id]);

    const fetchQuestAndPosts = async () => {
        try {
            // Fetch quest details
            const questsResponse = await fetch(`/api/quests?area_id=1`); // We'll need to get all quests
            const allQuests = await questsResponse.json();
            const currentQuest = allQuests.find((q: Quest) => q.id === Number(id));
            setQuest(currentQuest);

            // Fetch posts
            const postsResponse = await fetch(`/api/posts?quest_id=${id}`);
            const postsData = await postsResponse.json();
            setPosts(postsData);
        } catch (error) {
            console.error("Failed to fetch data:", error);
        } finally {
            setLoading(false);
        }
    };

    const handleCreatePost = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!newPostContent.trim() || submitting) return;

        setSubmitting(true);
        try {
            const response = await fetch("/api/posts", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    quest_id: Number(id),
                    name: newPostName.trim() || null,
                    content: newPostContent,
                }),
            });

            if (response.ok) {
                setNewPostName("");
                setNewPostContent("");
                await fetchQuestAndPosts();
            }
        } catch (error) {
            console.error("Failed to create post:", error);
        } finally {
            setSubmitting(false);
        }
    };

    const formatDate = (dateString: string) => {
        const date = new Date(dateString);
        return date.toLocaleString("ja-JP", {
            year: "numeric",
            month: "2-digit",
            day: "2-digit",
            hour: "2-digit",
            minute: "2-digit",
        });
    };

    if (loading) {
        return (
            <Layout>
                <div className="text-center py-12">
                    <p className="text-muted-foreground">読み込み中...</p>
                </div>
            </Layout>
        );
    }

    if (!quest) {
        return (
            <Layout>
                <div className="text-center py-12">
                    <p className="text-muted-foreground">依頼が見つかりません</p>
                </div>
            </Layout>
        );
    }

    return (
        <Layout>
            <div className="max-w-4xl mx-auto">
                <Link href={`/area/${quest.area_id}`}>
                    <Button variant="ghost" className="mb-6">
                        <ArrowLeft className="h-4 w-4 mr-2" />
                        依頼一覧へ戻る
                    </Button>
                </Link>

                <div className="mb-8">
                    <h2 className="text-3xl font-bold mb-2">{quest.title}</h2>
                    <p className="text-sm text-muted-foreground">
                        作成日時: {formatDate(quest.created_at)}
                    </p>
                </div>

                <Separator className="my-8" />

                {/* Post List */}
                <div className="space-y-4 mb-8">
                    <h3 className="text-xl font-semibold mb-4 flex items-center gap-2">
                        <MessageSquare className="h-5 w-5 text-primary" />
                        発言一覧 ({posts.length})
                    </h3>

                    {posts.length === 0 ? (
                        <Card>
                            <CardContent className="py-8 text-center text-muted-foreground">
                                まだ発言がありません。最初の発言をしてみましょう。
                            </CardContent>
                        </Card>
                    ) : (
                        posts.map((post, index) => (
                            <motion.div
                                key={post.id}
                                initial={{ opacity: 0, y: 8 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.2, delay: index * 0.02 }}
                            >
                                <Card>
                                    <CardContent className="pt-6">
                                        <div className="flex gap-4">
                                            <div className="flex-shrink-0 text-center">
                                                <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center text-primary font-bold">
                                                    {index + 1}
                                                </div>
                                            </div>
                                            <div className="flex-1 min-w-0">
                                                <div className="flex items-baseline gap-3 mb-2">
                                                    <span className="font-semibold text-accent">
                                                        {post.name || "名もなき冒険者"}
                                                    </span>
                                                    <span className="text-xs text-muted-foreground">
                                                        {formatDate(post.created_at)}
                                                    </span>
                                                </div>
                                                <p className="text-foreground whitespace-pre-wrap break-words">
                                                    {post.content}
                                                </p>
                                            </div>
                                        </div>
                                    </CardContent>
                                </Card>
                            </motion.div>
                        ))
                    )}
                </div>

                {/* New Post Form */}
                <Card className="sticky bottom-4">
                    <CardHeader>
                        <CardTitle className="text-lg">新しい発言を投稿</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <form onSubmit={handleCreatePost} className="space-y-4">
                            <div>
                                <Input
                                    placeholder="呼び名（任意）"
                                    value={newPostName}
                                    onChange={(e) => setNewPostName(e.target.value)}
                                    disabled={submitting}
                                />
                                <p className="text-xs text-muted-foreground mt-1">
                                    ※ 未入力の場合は「名もなき冒険者」として表示されます
                                </p>
                            </div>
                            <Textarea
                                placeholder="発言内容を入力..."
                                value={newPostContent}
                                onChange={(e) => setNewPostContent(e.target.value)}
                                disabled={submitting}
                                rows={4}
                            />
                            <Button
                                type="submit"
                                disabled={submitting || !newPostContent.trim()}
                                className="w-full"
                            >
                                投稿する
                            </Button>
                        </form>
                    </CardContent>
                </Card>
            </div>
        </Layout>
    );
}
