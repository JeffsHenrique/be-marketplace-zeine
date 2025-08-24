import type { Product, ProductInsert } from "./drizzle/drizzle-types";

export interface ProductsRepository {
    createProduct(data: ProductInsert): Promise<Product>
    findProductById(id: number): Promise<Product | null>
    findProductsByStatus(status: string, page: number, limit: number): Promise<Product[]>
    updateProduct(productId: number, data: Partial<ProductInsert>): Promise<Product>
    deleteProduct(userId: number, productId: number): Promise<Product>
}