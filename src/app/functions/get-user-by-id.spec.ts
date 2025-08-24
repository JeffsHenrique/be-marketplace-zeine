import type { UserInsert } from "@/infra/http/repositories/drizzle/drizzle-types"
import { InMemoryUsersRepository } from "@/infra/http/repositories/in-memory/in-memory-users-repository"
import { beforeEach, describe, expect, it } from "vitest"
import { GetUserByIdUseCase } from "./get-user-by-id"

describe('get user by id', () => {
    let repository: InMemoryUsersRepository
    let sut: GetUserByIdUseCase

    beforeEach(() => {
        repository = new InMemoryUsersRepository()
        sut = new GetUserByIdUseCase(repository)
    })

    it('should be able to get a user', async () => {
        const userData: UserInsert = {
            name: 'Zeine INC',
            email: 'marketplace@email.com',
            password_hash: '123456',
            telephone_number: undefined
        }

        await repository.createUser(userData)

        const { user } = await sut.execute({
            id: 1
        })

        expect(user.id).toEqual(1)
    })

    it('should not be able to get a user with wrong id', async () => {
        await expect(() =>
            sut.execute({
                id: 2
            })
        ).rejects.toBeInstanceOf(Error)
    })
})