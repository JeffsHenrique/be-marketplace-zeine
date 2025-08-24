import { relations } from "drizzle-orm";
import { integer, pgTable, text, timestamp, varchar } from "drizzle-orm/pg-core";
import { users } from "./users";

export const products = pgTable('products', {
    id: integer('id').primaryKey().generatedAlwaysAsIdentity(),
    public_id: varchar('public_id', { length: 255 }).notNull().unique(),
    user_id: integer('user_id').notNull().references(() => users.id),
    image: varchar('image').notNull(),
    category: varchar('category').notNull(),
    title: varchar('title').notNull(),
    description: text('description').notNull(),
    price_in_cents: integer('price_in_cents').notNull(),
    status: varchar('status').notNull(),
    created_at: timestamp('created_at', { mode: 'date' }).notNull().defaultNow(),
    published_at: timestamp('published_at', { mode: 'date' }).defaultNow(),
    updated_at: timestamp('updated_at', { mode: 'date' }).notNull().defaultNow().$onUpdate(() => new Date()),
})

export const productsRelations = relations(products, ({ one }) => ({
    user: one(users, {
        fields: [products.user_id],
        references: [users.id],
    }),
}))