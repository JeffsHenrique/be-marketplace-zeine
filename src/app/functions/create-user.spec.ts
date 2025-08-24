import type { UserInsert } from "@/infra/http/repositories/drizzle/drizzle-types"
import { InMemoryUsersRepository } from "@/infra/http/repositories/in-memory/in-memory-users-repository"
import { ResourceAlreadyExistsError } from "@/infra/http/routes/errors/resource-already-exists-error"
import { beforeEach, describe, expect, it } from "vitest"
import { CreateUserUseCase } from "./create-user"

describe('create user', () => {
    let repository: InMemoryUsersRepository
    let sut: CreateUserUseCase

    beforeEach(() => {
        repository = new InMemoryUsersRepository()
        sut = new CreateUserUseCase(repository)
    })

    it('should be able to create a new user', async () => {
        const userData: UserInsert = {
            name: 'Zeine INC',
            email: 'marketplace@email.com',
            password_hash: '123456',
            telephone_number: undefined
        }

        const user = await repository.createUser(userData)

        expect(user).toEqual({
            id: 1,
            public_id: expect.any(String),
            name: 'Zeine INC',
            email: 'marketplace@email.com',
            telephone_number: expect.any(String),
            password_hash: '123456',
            created_at: expect.any(Date),
            updated_at: expect.any(Date),
            active: true
        })

        expect(repository.user).toHaveLength(1)
    })

    it('should not be able to create a new user with same email', async () => {
        const email = 'marketplace@email.com'

        const userData: UserInsert = {
            name: 'Zeine INC',
            email,
            password_hash: '123456',
            telephone_number: undefined
        }

        await repository.createUser(userData)

        await expect(() =>
            sut.execute({
                name: 'Outro usuário',
                email,
                password: '123456',
                telephone_number: undefined
            })
        ).rejects.toBeInstanceOf(ResourceAlreadyExistsError)
    })
})