import { db } from "@/infra/db";
import { products } from "@/infra/db/schema/products";
import { eq } from "drizzle-orm";
import { v7 as uuidv7 } from 'uuid';
import type { ProductsRepository } from "../products-repository";
import type { Product, ProductInsert } from "./drizzle-types";

export class DrizzleProductsRepository implements ProductsRepository {
    async createProduct(data: ProductInsert): Promise<Product> {
        const publicId = uuidv7()

        const productData = { ...data, public_id: publicId }
        const [product] = await db
            .insert(products)
            .values(productData)
            .returning()

        return product
    }

    async findProductById(id: number): Promise<Product | null> {
        const [product] = await db
            .select()
            .from(products)
            .where(eq(products.id, id))

        return product
    }

    async findProductsByStatus(status: string, page: number, limit = 20): Promise<Product[]> {
        const getProducts = await db.query.products.findMany({
            where: eq(products.status, status),
            orderBy: (products, { asc }) => asc(products.id),
            limit,
            offset: (page - 1) * limit,
        })

        return getProducts
    }

    async updateProduct(productId: number, data: Partial<ProductInsert>): Promise<Product> {
        const [product] = await db
            .update(products)
            .set(data)
            .where(eq(products.id, productId))
            .returning()

        return product
    }

    async deleteProduct(productId: number): Promise<Product> {
        const [product] = await db
            .delete(products)
            .where(eq(products.id, productId))
            .returning()

        return product
    }
}