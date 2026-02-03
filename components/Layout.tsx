import React from "react";
import { Swords } from "lucide-react";

interface LayoutProps {
    children: React.ReactNode;
}

export default function Layout({ children }: LayoutProps) {
    return (
        <div className="min-h-screen bg-background">
            <header className="border-b border-border bg-card/50 backdrop-blur">
                <div className="container mx-auto px-4 py-4">
                    <div className="flex items-center gap-3">
                        <Swords className="h-8 w-8 text-primary" />
                        <h1 className="text-2xl font-bold text-foreground">
                            冒険者の掲示板
                        </h1>
                    </div>
                </div>
            </header>

            <main className="container mx-auto px-4 py-8">
                {children}
            </main>

            <footer className="mt-auto border-t border-border py-6">
                <div className="container mx-auto px-4 text-center text-sm text-muted-foreground">
                    RPG風匿名掲示板 - 冒険者たちの情報交換所
                </div>
            </footer>
        </div>
    );
}
