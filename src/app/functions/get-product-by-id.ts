import type { Product } from "@/infra/http/repositories/drizzle/drizzle-types";
import type { ProductsRepository } from "@/infra/http/repositories/products-repository";
import type { UsersRepository } from "@/infra/http/repositories/users-repository";
import { ResourceNotFoundError } from "@/infra/http/routes/errors/resource-not-found-error";

interface GetProductByIdRequest {
    userId: number
    productId: number
}

interface GetProductByIdResponse {
    product: Product
}

export class GetProductByIdUseCase {
    constructor(
        private usersRepository: UsersRepository,
        private productsRepository: ProductsRepository,
    ) { }

    async execute({ userId, productId }: GetProductByIdRequest): Promise<GetProductByIdResponse> {
        const user = await this.usersRepository.findUserById(userId)

        if (!user) {
            throw new ResourceNotFoundError()
        }

        const product = await this.productsRepository.findProductById(productId)

        if (!product) {
            throw new ResourceNotFoundError()
        }

        return {
            product
        }
    }
}