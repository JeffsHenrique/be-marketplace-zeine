import { CreateProductUseCase } from "@/app/functions/create-product"
import { GetProductByIdUseCase } from "@/app/functions/get-product-by-id"
import { UpdateProductUseCase } from "@/app/functions/update-product"
import { DrizzleProductsRepository } from "../http/repositories/drizzle/drizzle-products-repository"
import { DrizzleUsersRepository } from "../http/repositories/drizzle/drizzle-users-repository"

export function makeCreateProductUseCase() {
    const usersRepository = new DrizzleUsersRepository()
    const productsRepository = new DrizzleProductsRepository()
    const createProductUseCase = new CreateProductUseCase(usersRepository, productsRepository)

    return createProductUseCase
}

export function makeGetProductByIdUseCase() {
    const usersRepository = new DrizzleUsersRepository()
    const productsRepository = new DrizzleProductsRepository()
    const getProductByIdUseCase = new GetProductByIdUseCase(usersRepository, productsRepository)

    return getProductByIdUseCase
}

export function makeUpdateProductUseCase() {
    const usersRepository = new DrizzleUsersRepository()
    const productsRepository = new DrizzleProductsRepository()
    const updateProductUseCase = new UpdateProductUseCase(usersRepository, productsRepository)

    return updateProductUseCase
}