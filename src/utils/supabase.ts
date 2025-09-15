import { createClient } from "@supabase/supabase-js";

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL!;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY!;

// Podstawowy client (bez auth)
export const supabase = createClient(supabaseUrl, supabaseAnonKey);

// Types dla bazy danych
export interface Planner {
  id: string;
  name: string;
  owner_id: string;
  created_at: string;
  budget?: number;
}
