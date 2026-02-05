import type { NextApiRequest, NextApiResponse } from "next";
import { supabase } from "@/lib/supabase";

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
    if (req.method === "GET") {
        try {
            const { data, error } = await supabase
                .from("areas")
                .select("*")
                .order("id", { ascending: true });

            if (error) throw error;
            res.status(200).json(data);
        } catch (error) {
            console.error("Error fetching areas:", error);
            res.status(500).json({ error: "Failed to fetch areas" });
        }
    } else if (req.method === "POST") {
        try {
            const { name, description } = req.body;

            if (!name) {
                return res.status(400).json({ error: "Name is required" });
            }

            const { data, error } = await supabase
                .from("areas")
                .insert([{ name, description: description || null }])
                .select()
                .single();

            if (error) throw error;
            res.status(201).json(data);
        } catch (error) {
            console.error("Error creating area:", error);
            res.status(500).json({ error: "Failed to create area" });
        }
    } else {
        res.status(405).json({ error: "Method not allowed" });
    }
}
