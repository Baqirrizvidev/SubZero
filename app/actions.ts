'use server'

import { db } from "@/db"; // This imports from the root 'db' folder
import { subscriptions } from "@/db/schema";
import { revalidatePath } from "next/cache";
import { eq } from "drizzle-orm";

export async function addSubscription(formData: FormData) {
  const name = formData.get("name") as string;
  // Convert price to cents (multiply by 100)
  const price = Number(formData.get("price")) * 100; 
  const dateStr = formData.get("date") as string;
  const category = formData.get("category") as string;

  if (!name || !price || !dateStr) return;

  await db.insert(subscriptions).values({
    name,
    price,
    renewalDate: new Date(dateStr),
    category,
    status: 'active'
  });

  // Refresh the page data immediately
  revalidatePath("/");
}

export async function deleteSubscription(id: number) {
  await db.delete(subscriptions).where(eq(subscriptions.id, id));
  revalidatePath("/");
}