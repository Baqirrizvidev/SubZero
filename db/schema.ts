// src/db/schema.ts
import { pgTable, serial, text, integer, timestamp, boolean } from "drizzle-orm/pg-core";

export const subscriptions = pgTable("subscriptions", {
  id: serial("id").primaryKey(),
  name: text("name").notNull(),
  price: integer("price").notNull(), // Stored in cents (e.g., $10.00 -> 1000)
  renewalDate: timestamp("renewal_date").notNull(),
  category: text("category").notNull(), // e.g., 'Entertainment', 'Utility'
  status: text("status").default("active"),
  createdAt: timestamp("created_at").defaultNow(),
});