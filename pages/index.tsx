import { useState, useEffect } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { Map } from "lucide-react";
import Layout from "@/components/Layout";
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

interface Area {
    id: number;
    name: string;
    description: string | null;
    created_at: string;
}

export default function Home() {
    const [areas, setAreas] = useState<Area[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchAreas();
    }, []);

    const fetchAreas = async () => {
        try {
            const response = await fetch("/api/areas");
            const data = await response.json();
            setAreas(data);
        } catch (error) {
            console.error("Failed to fetch areas:", error);
        } finally {
            setLoading(false);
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

    return (
        <Layout>
            <div className="max-w-6xl mx-auto">
                <div className="mb-8">
                    <h2 className="text-3xl font-bold mb-2">ワールドマップ</h2>
                    <p className="text-muted-foreground">
                        冒険の舞台となる地域を選んでください
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {areas.map((area, index) => (
                        <motion.div
                            key={area.id}
                            initial={{ opacity: 0, y: 8 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.2, delay: index * 0.05 }}
                        >
                            <Card className="h-full flex flex-col hover:border-primary/50 transition-colors">
                                <CardHeader>
                                    <div className="flex items-center gap-2 mb-2">
                                        <Map className="h-5 w-5 text-primary" />
                                        <CardTitle className="text-xl">{area.name}</CardTitle>
                                    </div>
                                    <CardDescription>{area.description}</CardDescription>
                                </CardHeader>
                                <CardFooter className="mt-auto">
                                    <Link href={`/area/${area.id}`} className="w-full">
                                        <Button className="w-full">この地域へ</Button>
                                    </Link>
                                </CardFooter>
                            </Card>
                        </motion.div>
                    ))}
                </div>
            </div>
        </Layout>
    );
}
