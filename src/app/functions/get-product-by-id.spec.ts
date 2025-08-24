import { InMemoryProductsRepository } from "@/infra/http/repositories/in-memory/in-memory-products-repository"
import { InMemoryUsersRepository } from "@/infra/http/repositories/in-memory/in-memory-users-repository"
import { ResourceNotFoundError } from "@/infra/http/routes/errors/resource-not-found-error"
import { makeRandomUser } from "@/test/factories/make-user"
import { beforeEach, describe, expect, it } from "vitest"
import { ProductCategory } from "../types/ProductCategory"
import { ProductStatus } from "../types/ProductStatus"
import { GetProductByIdUseCase } from "./get-product-by-id"

describe('get product by id', () => {
    let usersRepository: InMemoryUsersRepository
    let productRepository: InMemoryProductsRepository
    let sut: GetProductByIdUseCase

    beforeEach(() => {
        usersRepository = new InMemoryUsersRepository()
        productRepository = new InMemoryProductsRepository()
        sut = new GetProductByIdUseCase(usersRepository, productRepository)
    })

    it('should be able to get a product', async () => {
        const userData = await makeRandomUser()

        await usersRepository.createUser(userData)

        const newProduct = {
            user_id: usersRepository.user[0].id,
            title: 'Camisa',
            description: 'Descrição da camisa',
            price_in_cents: 10000,
            category: ProductCategory.CLOTHES,
            image: '',
            status: ProductStatus.PUBLISHED
        }

        await productRepository.createProduct(newProduct)

        const result = await sut.execute({ userId: usersRepository.user[0].id, productId: productRepository.products[0].id })

        expect(result.product).toEqual({
            id: 1,
            public_id: expect.any(String),
            user_id: 1,
            image: expect.any(String),
            category: ProductCategory.CLOTHES,
            title: 'Camisa',
            description: 'Descrição da camisa',
            price_in_cents: 10000,
            status: ProductStatus.PUBLISHED,
            created_at: expect.any(Date),
            published_at: expect.any(Date),
            updated_at: expect.any(Date)
        })
    })

    it('should not be able to get product if user does not exist', async () => {
        await expect(() =>
            sut.execute({ userId: 1, productId: 1 })
        ).rejects.toBeInstanceOf(ResourceNotFoundError)
    })

    it('should not be able to get product if product does not exist', async () => {
        const userData = await makeRandomUser()

        await usersRepository.createUser(userData)

        await expect(() =>
            sut.execute({ userId: usersRepository.user[0].id, productId: 1 })
        ).rejects.toBeInstanceOf(ResourceNotFoundError)
    })
})