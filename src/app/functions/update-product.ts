import type { Product } from "@/infra/http/repositories/drizzle/drizzle-types"
import type { ProductsRepository } from "@/infra/http/repositories/products-repository"
import type { UsersRepository } from "@/infra/http/repositories/users-repository"
import { ResourceNotFoundError } from "@/infra/http/routes/errors/resource-not-found-error"
import z from "zod"
import { ProductCategory } from "../types/ProductCategory"
import { ProductStatus } from "../types/ProductStatus"
import { formatPrice } from "../utils/formatPrice"

export const updateProductInput = z.object({
    title: z.string().min(3, { message: 'O título deve conter no mínimo 3 caracteres.' }).max(50, { message: 'O título deve conter no máximo 50 caracteres.' }).optional(),
    description: z.string().min(3, { message: 'A descrição deve conter no mínimo 3 caracteres.' }).max(500, { message: 'A descrição deve conter no máximo 500 caracteres.' }).optional(),
    price: z.number().optional(),
    category: z.enum(ProductCategory, { message: 'A categoria deve ser uma das opções disponíveis.' }).optional(),
    image: z.string().optional(),
    status: z.enum(ProductStatus).default(ProductStatus.PUBLISHED).optional()
})

type UpdateProductInput = z.infer<typeof updateProductInput>

interface UpdateProductRequest {
    userId: number
    productId: number
}

interface UpdateProductResponse {
    updatedProduct: Product
}

export class UpdateProductUseCase {
    constructor(
        private usersRepository: UsersRepository,
        private productsRepository: ProductsRepository
    ) { }

    async execute(input: UpdateProductInput, { userId, productId }: UpdateProductRequest): Promise<UpdateProductResponse> {
        const { title, description, price, category, image, status } = updateProductInput.parse(input)

        const user = await this.usersRepository.findUserById(userId)

        if (!user) {
            throw new ResourceNotFoundError()
        }

        const product = await this.productsRepository.findProductById(productId)

        if (!product) {
            throw new ResourceNotFoundError()
        }

        const updatedProduct = await this.productsRepository.updateProduct(
            productId,
            {
                title,
                description,
                price_in_cents: price ? formatPrice(price) : product.price_in_cents,
                category,
                image,
                status
            }
        )

        return {
            updatedProduct
        }
    }
}