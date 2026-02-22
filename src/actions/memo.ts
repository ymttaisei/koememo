"use server";

import { createClient } from "@/lib/supabase/server";
import { getUser } from "@/lib/supabase/queries";
import { revalidatePath } from "next/cache";
import type { Memo } from "@/types/memo";

export async function getMemos(): Promise<Memo[]> {
  const user = await getUser();
  if (!user) return [];

  const supabase = await createClient();
  const { data, error } = await supabase
    .from("memos")
    .select("*")
    .eq("user_id", user.id)
    .order("created_at", { ascending: false });

  if (error) {
    console.error("Failed to fetch memos:", error);
    return [];
  }

  return data as Memo[];
}

export async function getMemo(id: string): Promise<Memo | null> {
  const user = await getUser();
  if (!user) return null;

  const supabase = await createClient();
  const { data, error } = await supabase
    .from("memos")
    .select("*")
    .eq("id", id)
    .eq("user_id", user.id)
    .single();

  if (error) {
    console.error("Failed to fetch memo:", error);
    return null;
  }

  return data as Memo;
}

export async function deleteMemo(id: string): Promise<void> {
  const user = await getUser();
  if (!user) return;

  const supabase = await createClient();
  const { error } = await supabase
    .from("memos")
    .delete()
    .eq("id", id)
    .eq("user_id", user.id);

  if (error) {
    console.error("Failed to delete memo:", error);
    return;
  }

  revalidatePath("/dashboard");
}

export async function getTodayMemoCount(): Promise<number> {
  const user = await getUser();
  if (!user) return 0;

  const todayStart = new Date();
  todayStart.setUTCHours(0, 0, 0, 0);

  const supabase = await createClient();
  const { count, error } = await supabase
    .from("memos")
    .select("*", { count: "exact", head: true })
    .eq("user_id", user.id)
    .gte("created_at", todayStart.toISOString());

  if (error) {
    console.error("Failed to count today's memos:", error);
    return 0;
  }

  return count ?? 0;
}
