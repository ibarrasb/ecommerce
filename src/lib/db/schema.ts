import { pgTable, serial, text, numeric, timestamp } from 'drizzle-orm/pg-core';
import { InferSelectModel, InferInsertModel } from 'drizzle-orm';

export const products = pgTable('products', {
  id: serial('id').primaryKey(),
  name: text('name').notNull(),
  description: text('description'),
  price: numeric('price', { precision: 10, scale: 2 }).notNull(),
  image: text('image'),
  category: text('category'),
  brand: text('brand'),
  createdAt: timestamp('created_at', { withTimezone: true }).defaultNow().notNull(),
  updatedAt: timestamp('updated_at', { withTimezone: true }).defaultNow().notNull(),
});

// ✅ Export TS types
export type Product = InferSelectModel<typeof products>;  // a row returned from SELECT
export type NewProduct = InferInsertModel<typeof products>; // shape for INSERT
