import type { NextApiRequest, NextApiResponse } from "next";
import { supabase, type Quest } from "@/lib/supabase";

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
    if (req.method === "GET") {
        try {
            const { area_id } = req.query;

            if (!area_id) {
                return res.status(400).json({ error: "area_id is required" });
            }

            const { data, error } = await supabase
                .from("quests")
                .select("*")
                .eq("area_id", area_id)
                .order("created_at", { ascending: false });

            if (error) throw error;

            res.status(200).json(data);
        } catch (error) {
            console.error("Error fetching quests:", error);
            res.status(500).json({ error: "Failed to fetch quests" });
        }
    } else if (req.method === "POST") {
        try {
            const { area_id, title } = req.body;

            if (!area_id || !title) {
                return res.status(400).json({ error: "area_id and title are required" });
            }

            const { data, error } = await supabase
                .from("quests")
                .insert([{ area_id, title }])
                .select()
                .single();

            if (error) throw error;

            res.status(201).json(data);
        } catch (error) {
            console.error("Error creating quest:", error);
            res.status(500).json({ error: "Failed to create quest" });
        }
    } else {
        res.status(405).json({ error: "Method not allowed" });
    }
}
