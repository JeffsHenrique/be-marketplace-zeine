import { InMemoryProductsRepository } from "@/infra/http/repositories/in-memory/in-memory-products-repository"
import { InMemoryUsersRepository } from "@/infra/http/repositories/in-memory/in-memory-users-repository"
import { ResourceNotFoundError } from "@/infra/http/routes/errors/resource-not-found-error"
import { makeRandomProduct } from "@/test/factories/make-product"
import { makeRandomUser } from "@/test/factories/make-user"
import { beforeEach, describe, expect, it } from "vitest"
import { ProductCategory } from "../types/ProductCategory"
import { ProductStatus } from "../types/ProductStatus"
import { UpdateProductUseCase } from "./update-product"

describe('update product', () => {
    let usersRepository: InMemoryUsersRepository
    let productsRepository: InMemoryProductsRepository
    let sut: UpdateProductUseCase

    beforeEach(() => {
        usersRepository = new InMemoryUsersRepository()
        productsRepository = new InMemoryProductsRepository()
        sut = new UpdateProductUseCase(usersRepository, productsRepository)
    })

    it('should be able to update a product', async () => {
        const user = await makeRandomUser()

        await usersRepository.createUser(user)

        const newProduct = await makeRandomProduct(usersRepository.user[0].id)

        await productsRepository.createProduct(newProduct)

        const { updatedProduct } = await sut.execute({
            title: 'Título atualizado',
            description: 'Descrição atualizada',
            price: 123456789,
            category: ProductCategory.COSMETICS,
            image: '',
            status: ProductStatus.PUBLISHED
        }, {
            userId: usersRepository.user[0].id,
            productId: productsRepository.products[0].id
        })

        expect(updatedProduct).toEqual({
            id: 1,
            public_id: expect.any(String),
            user_id: 1,
            image: expect.any(String),
            category: ProductCategory.COSMETICS,
            title: 'Título atualizado',
            description: 'Descrição atualizada',
            price_in_cents: 12345678900,
            status: ProductStatus.PUBLISHED,
            created_at: expect.any(Date),
            published_at: expect.any(Date),
            updated_at: expect.any(Date),
        })
    })

    it('should not be able to get product if user does not exist', async () => {
        const product = await makeRandomProduct(1)
        await expect(() =>
            sut.execute(product, { userId: 1, productId: 1 })
        ).rejects.toBeInstanceOf(ResourceNotFoundError)
    })

    it('should not be able to get product if product does not exist', async () => {
        const userData = await makeRandomUser()

        await usersRepository.createUser(userData)

        const product = await makeRandomProduct(1)

        await expect(() =>
            sut.execute(product, { userId: usersRepository.user[0].id, productId: 1 })
        ).rejects.toBeInstanceOf(ResourceNotFoundError)
    })
})