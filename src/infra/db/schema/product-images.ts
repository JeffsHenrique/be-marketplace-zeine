import { relations } from "drizzle-orm";
import { boolean, integer, pgTable, text } from "drizzle-orm/pg-core";
import { products } from "./products";

export const productImages = pgTable('product_images', {
    id: integer('id').primaryKey().generatedAlwaysAsIdentity(),
    product_id: integer('product_id').notNull().references(() => products.id),
    url_image: text('url_image').notNull(),
    main: boolean('main').notNull().default(false),
    order: integer('order').notNull().default(0),
})

export const productImagesRelations = relations(productImages, ({ one }) => ({
    product: one(products, {
        fields: [productImages.product_id],
        references: [products.id]
    })
}))