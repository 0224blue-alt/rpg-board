import type { NextApiRequest, NextApiResponse } from "next";
import { db } from "@/lib/db";

interface Area {
    id: number;
    name: string;
    description: string | null;
    created_at: string;
}

export default function handler(req: NextApiRequest, res: NextApiResponse) {
    if (req.method === "GET") {
        try {
            const areas = db.prepare("SELECT * FROM areas ORDER BY id ASC").all() as Area[];
            res.status(200).json(areas);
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

            const result = db.prepare("INSERT INTO areas (name, description) VALUES (?, ?)").run(name, description || null);
            const newArea = db.prepare("SELECT * FROM areas WHERE id = ?").get(result.lastInsertRowid) as Area;

            res.status(201).json(newArea);
        } catch (error) {
            console.error("Error creating area:", error);
            res.status(500).json({ error: "Failed to create area" });
        }
    } else {
        res.status(405).json({ error: "Method not allowed" });
    }
}
