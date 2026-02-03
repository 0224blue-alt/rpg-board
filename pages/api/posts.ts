import type { NextApiRequest, NextApiResponse } from "next";
import { supabase, type Post } from "@/lib/supabase";

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
    if (req.method === "GET") {
        try {
            const { quest_id } = req.query;

            if (!quest_id) {
                return res.status(400).json({ error: "quest_id is required" });
            }

            const { data, error } = await supabase
                .from("posts")
                .select("*")
                .eq("quest_id", quest_id)
                .order("created_at", { ascending: true });

            if (error) throw error;

            res.status(200).json(data);
        } catch (error) {
            console.error("Error fetching posts:", error);
            res.status(500).json({ error: "Failed to fetch posts" });
        }
    } else if (req.method === "POST") {
        try {
            const { quest_id, name, content } = req.body;

            if (!quest_id || !content) {
                return res.status(400).json({ error: "quest_id and content are required" });
            }

            const { data, error } = await supabase
                .from("posts")
                .insert([{ quest_id, name: name || null, content }])
                .select()
                .single();

            if (error) throw error;

            res.status(201).json(data);
        } catch (error) {
            console.error("Error creating post:", error);
            res.status(500).json({ error: "Failed to create post" });
        }
    } else {
        res.status(405).json({ error: "Method not allowed" });
    }
}
