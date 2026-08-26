import { getSupabaseClient } from "@/lib/supabaseClient";

export class ComplaintService {
  async getAll() {
    const db = getSupabaseClient();
    if (!db) return [];
    const { data, error } = await db
      .from("complaints")
      .select("*, passengers(name)")
      .order("created_at", { ascending:false });
    if (error) throw error;
    return (data || []).map(c => ({
      ...c,
      passenger_name: c.passengers?.name || "Unknown"
    }));
  }

  async resolve(id) {
    const db = getSupabaseClient();
    if (!db) throw new Error("Supabase is not configured.");
    const { data, error } = await db
      .from("complaints")
      .update({ status:"Resolved", resolved_at:new Date().toISOString() })
      .eq("id", id)
      .select()
      .single();
    if (error) throw error;
    return data;
  }
}
