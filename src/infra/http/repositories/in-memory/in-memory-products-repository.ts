import { v7 as uuidv7 } from 'uuid';
import type { Product, ProductInsert } from "../drizzle/drizzle-types";
import type { ProductsRepository } from "../products-repository";

export class InMemoryProductsRepository implements ProductsRepository {
    public products: Product[] = []
    private idCounter = 1

    async createProduct(data: ProductInsert): Promise<Product> {
        const productPublicId = uuidv7()

        const product = {
            id: this.idCounter++,
            public_id: productPublicId,
            user_id: data.user_id,
            image: data.image,
            category: data.category,
            title: data.title,
            description: data.description,
            price_in_cents: data.price_in_cents,
            status: data.status,
            created_at: new Date(),
            published_at: new Date(),
            updated_at: new Date(),
        }

        this.products.push(product)

        return product
    }

    async findProductById(id: number): Promise<Product | null> {
        const product = this.products.find(product => product.id === id)

        if (!product) {
            return null
        }

        return product
    }

    async findProductsByStatus(status: string, page: number, limit: number): Promise<Product[]> {
        const products = this.products.filter(product => product.status === status).slice((page - 1) * limit, page * limit)

        if (!products) {
            return []
        }

        return products
    }

    async updateProduct(productId: number, data: Partial<ProductInsert>): Promise<Product> {
        const product = this.products.find(product => product.id === productId)

        if (!product) {
            throw new Error('Product not found')
        }

        Object.assign(product, data)

        return product
    }

    async deleteProduct(userId: number, productId: number): Promise<Product> {
        const product = this.products.find(product => product.id === productId)

        if (!product) {
            throw new Error('Product not found')
        }

        if (product.user_id !== userId) {
            throw new Error('You do not have permission to delete this product.')
        }

        this.products = this.products.filter(product => product.id !== productId)

        return product
    }
}