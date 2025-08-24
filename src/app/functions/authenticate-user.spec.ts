import { InMemoryUsersRepository } from "@/infra/http/repositories/in-memory/in-memory-users-repository"
import type { TokenGenerator } from "@/infra/http/repositories/token-generator"
import { UnauthorizedError } from "@/infra/http/routes/errors/unauthorized-error"
import bcrypt from 'bcryptjs'
import { beforeEach, describe, expect, it, vitest } from "vitest"
import { AuthenticateUserUseCase } from "./authenticate-user"

const mockTokenGenerator: TokenGenerator = {
    generate: vitest.fn().mockResolvedValue('mock-jwt-token'),
    verify: vitest.fn()
}

describe('authenticate user', () => {
    let usersRepository: InMemoryUsersRepository
    let sut: AuthenticateUserUseCase

    beforeEach(() => {
        usersRepository = new InMemoryUsersRepository()
        sut = new AuthenticateUserUseCase(usersRepository, mockTokenGenerator)
    })

    it('should be able to authenticate a user', async () => {
        const userData = {
            name: 'Zeine INC',
            email: 'marketplace@email.com',
            password_hash: await bcrypt.hash('123456', 10),
            telephone_number: undefined
        }

        await usersRepository.createUser(userData)

        const { token } = await sut.execute({
            email: 'marketplace@email.com',
            password: '123456'
        })

        expect(token).toEqual(expect.any(String))
    })

    it('should not be able to authenticate a user if email or password is incorrect', async () => {
        const userData = {
            name: 'Zeine INC',
            email: 'marketplace@email.com',
            password_hash: await bcrypt.hash('123456', 10),
            telephone_number: undefined
        }

        await usersRepository.createUser(userData)

        await expect(() =>
            sut.execute({
                email: 'marketplace@email.com',
                password: 'wrong-password'
            })
        ).rejects.toBeInstanceOf(UnauthorizedError)
    })
})