import { getSupabaseClient } from "@/lib/supabaseClient";

export class PassengerService {
  async getAll() {
    const db = getSupabaseClient();
    if (!db) return [];
    const { data, error } = await db.from("passengers").select("*").order("created_at", { ascending:false });
    if (error) throw error;
    return data || [];
  }
}
