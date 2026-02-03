import { useState, useEffect } from "react";
import { useRouter } from "next/router";
import Link from "next/link";
import { motion } from "framer-motion";
import { Scroll, ArrowLeft } from "lucide-react";
import Layout from "@/components/Layout";
import { Card, CardHeader, CardTitle, CardContent, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Separator } from "@/components/ui/separator";

interface Quest {
    id: number;
    area_id: number;
    title: string;
    created_at: string;
}

interface Area {
    id: number;
    name: string;
    description: string | null;
}

export default function AreaPage() {
    const router = useRouter();
    const { id } = router.query;
    const [area, setArea] = useState<Area | null>(null);
    const [quests, setQuests] = useState<Quest[]>([]);
    const [newQuestTitle, setNewQuestTitle] = useState("");
    const [loading, setLoading] = useState(true);
    const [submitting, setSubmitting] = useState(false);

    useEffect(() => {
        if (id) {
            fetchAreaAndQuests();
        }
    }, [id]);

    const fetchAreaAndQuests = async () => {
        try {
            // Fetch area details
            const areaResponse = await fetch("/api/areas");
            const areas = await areaResponse.json();
            const currentArea = areas.find((a: Area) => a.id === Number(id));
            setArea(currentArea);

            // Fetch quests
            const questsResponse = await fetch(`/api/quests?area_id=${id}`);
            const questsData = await questsResponse.json();
            setQuests(questsData);
        } catch (error) {
            console.error("Failed to fetch data:", error);
        } finally {
            setLoading(false);
        }
    };

    const handleCreateQuest = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!newQuestTitle.trim() || submitting) return;

        setSubmitting(true);
        try {
            const response = await fetch("/api/quests", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    area_id: Number(id),
                    title: newQuestTitle,
                }),
            });

            if (response.ok) {
                setNewQuestTitle("");
                await fetchAreaAndQuests();
            }
        } catch (error) {
            console.error("Failed to create quest:", error);
        } finally {
            setSubmitting(false);
        }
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

    if (!area) {
        return (
            <Layout>
                <div className="text-center py-12">
                    <p className="text-muted-foreground">地域が見つかりません</p>
                </div>
            </Layout>
        );
    }

    return (
        <Layout>
            <div className="max-w-4xl mx-auto">
                <Link href="/">
                    <Button variant="ghost" className="mb-6">
                        <ArrowLeft className="h-4 w-4 mr-2" />
                        ワールドマップへ戻る
                    </Button>
                </Link>

                <div className="mb-8">
                    <h2 className="text-3xl font-bold mb-2">{area.name}</h2>
                    <p className="text-muted-foreground">{area.description}</p>
                </div>

                <Separator className="my-8" />

                {/* New Quest Form */}
                <Card className="mb-8">
                    <CardHeader>
                        <CardTitle className="text-lg">新しい依頼を作成</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <form onSubmit={handleCreateQuest} className="flex gap-2">
                            <Input
                                placeholder="依頼のタイトルを入力..."
                                value={newQuestTitle}
                                onChange={(e) => setNewQuestTitle(e.target.value)}
                                disabled={submitting}
                            />
                            <Button type="submit" disabled={submitting || !newQuestTitle.trim()}>
                                作成
                            </Button>
                        </form>
                    </CardContent>
                </Card>

                {/* Quest List */}
                <div className="space-y-4">
                    <h3 className="text-xl font-semibold mb-4">依頼一覧</h3>
                    {quests.length === 0 ? (
                        <Card>
                            <CardContent className="py-8 text-center text-muted-foreground">
                                まだ依頼がありません。最初の依頼を作成してみましょう。
                            </CardContent>
                        </Card>
                    ) : (
                        quests.map((quest, index) => (
                            <motion.div
                                key={quest.id}
                                initial={{ opacity: 0, y: 8 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.2, delay: index * 0.03 }}
                            >
                                <Card className="hover:border-primary/50 transition-colors">
                                    <CardHeader>
                                        <div className="flex items-center gap-2">
                                            <Scroll className="h-5 w-5 text-accent" />
                                            <CardTitle className="text-lg">{quest.title}</CardTitle>
                                        </div>
                                    </CardHeader>
                                    <CardFooter>
                                        <Link href={`/quest/${quest.id}`} className="w-full">
                                            <Button variant="outline" className="w-full">
                                                依頼を確認する
                                            </Button>
                                        </Link>
                                    </CardFooter>
                                </Card>
                            </motion.div>
                        ))
                    )}
                </div>
            </div>
        </Layout>
    );
}
