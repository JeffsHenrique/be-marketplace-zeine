import type { UserInsert } from "@/infra/http/repositories/drizzle/drizzle-types"
import { InMemoryProductsRepository } from "@/infra/http/repositories/in-memory/in-memory-products-repository"
import { InMemoryUsersRepository } from "@/infra/http/repositories/in-memory/in-memory-users-repository"
import { ResourceNotFoundError } from "@/infra/http/routes/errors/resource-not-found-error"
import { beforeEach, describe, expect, it } from "vitest"
import { ProductCategory } from "../types/ProductCategory"
import { ProductStatus } from "../types/ProductStatus"
import { CreateProductUseCase } from "./create-product"

describe('create product', () => {
    let usersRepository: InMemoryUsersRepository
    let productRepository: InMemoryProductsRepository
    let sut: CreateProductUseCase

    beforeEach(() => {
        usersRepository = new InMemoryUsersRepository()
        productRepository = new InMemoryProductsRepository()
        sut = new CreateProductUseCase(usersRepository, productRepository)
    })

    it('should be able to create a product', async () => {
        const userData: UserInsert = {
            name: 'Zeine INC',
            email: 'marketplace@email.com',
            password_hash: '123456',
            telephone_number: undefined
        }

        await usersRepository.createUser(userData)

        const newProduct = {
            title: 'Camisa',
            description: 'Descrição da camisa',
            price: 100,
            category: ProductCategory.CLOTHES,
            image: '',
            status: ProductStatus.PUBLISHED
        }

        const result = await sut.execute(newProduct, { userId: usersRepository.user[0].id })

        expect(result.newProduct).toEqual({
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

        expect(productRepository.products).toHaveLength(1)
    })

    it('should not be able to create product if user does not exist', async () => {
        const newProduct = {
            title: 'Camisa',
            description: 'Descrição da camisa',
            price: 100,
            category: ProductCategory.CLOTHES,
            image: '',
            status: ProductStatus.PUBLISHED
        }

        await expect(() =>
            sut.execute(newProduct, { userId: 1 })
        ).rejects.toBeInstanceOf(ResourceNotFoundError)
    })
})