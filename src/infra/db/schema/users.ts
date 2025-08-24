import { relations } from "drizzle-orm";
import { boolean, integer, pgTable, text, timestamp, varchar } from "drizzle-orm/pg-core";
import { products } from "./products";

export const users = pgTable('users', {
    id: integer('id').primaryKey().generatedAlwaysAsIdentity(),
    public_id: varchar('public_id', { length: 40 }).notNull().unique(),
    email: varchar('email').notNull().unique(),
    name: varchar('name').notNull(),
    telephone_number: varchar('telephone_number'),
    password_hash: text('password_hash').notNull(),
    created_at: timestamp('created_at', { mode: 'date' }).notNull().defaultNow(),
    updated_at: timestamp('updated_at', { mode: 'date' }).notNull().defaultNow().$onUpdate(() => new Date()),
    active: boolean('active').notNull().default(true)
})

export const usersRelations = relations(users, ({ many }) => ({
    products: many(products)
}))