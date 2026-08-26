import { getSupabaseClient } from "@/lib/supabaseClient";

export class PaymentService {
  async getAll() {
    const db = getSupabaseClient();
    if (!db) return [];
    const { data, error } = await db
      .from("payments")
      .select("*, passengers(name)")
      .order("paid_at", { ascending:false });
    if (error) throw error;
    return (data || []).map(p => ({
      ...p,
      passenger_name: p.passengers?.name || "Unknown"
    }));
  }
}
