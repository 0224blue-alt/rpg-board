import { createClient } from "@supabase/supabase-js";

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!;
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!;

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

// Database types
export interface Area {
    id: number;
    name: string;
    description: string | null;
    created_at: string;
}

export interface Quest {
    id: number;
    area_id: number;
    title: string;
    created_at: string;
}

export interface Post {
    id: number;
    quest_id: number;
    name: string | null;
    content: string;
    created_at: string;
}
