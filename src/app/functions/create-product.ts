import type { Product } from "@/infra/http/repositories/drizzle/drizzle-types";
import type { ProductsRepository } from "@/infra/http/repositories/products-repository";
import type { UsersRepository } from "@/infra/http/repositories/users-repository";
import { ResourceNotFoundError } from "@/infra/http/routes/errors/resource-not-found-error";
import z from "zod";
import { ProductCategory } from "../types/ProductCategory";
import { ProductStatus } from "../types/ProductStatus";
import { formatPrice } from "../utils/formatPrice";

export const createProductInput = z.object({
    title: z.string().min(3, { message: 'O título deve conter no mínimo 3 caracteres.' }).max(50, { message: 'O título deve conter no máximo 50 caracteres.' }),
    description: z.string().min(3, { message: 'A descrição deve conter no mínimo 3 caracteres.' }).max(500, { message: 'A descrição deve conter no máximo 500 caracteres.' }),
    price: z.number(),
    category: z.enum(ProductCategory, { message: 'A categoria deve ser uma das opções disponíveis.' }),
    image: z.string().optional(),
    status: z.enum(ProductStatus).default(ProductStatus.PUBLISHED).optional()
})

type CreateProductInput = z.infer<typeof createProductInput>

type CreateProductOutput = {
    newProduct: Product
}

type CreateProductRequestParams = {
    userId: number
}

export class CreateProductUseCase {
    constructor(
        private usersRepository: UsersRepository,
        private productsRepository: ProductsRepository,
    ) { }

    async execute(input: CreateProductInput, request: CreateProductRequestParams): Promise<CreateProductOutput> {
        const { title, description, price, category, image, status } = createProductInput.parse(input)
        const { userId } = request

        const user = await this.usersRepository.findUserById(userId)

        if (!user) {
            throw new ResourceNotFoundError()
        }

        const user_id = user.id

        const priceInCents = formatPrice(price)

        const newProduct = await this.productsRepository.createProduct({
            user_id,
            title,
            description,
            price_in_cents: priceInCents,
            category,
            image: image || '',
            status: status || ProductStatus.PUBLISHED,
        })

        return {
            newProduct
        }
    }
}