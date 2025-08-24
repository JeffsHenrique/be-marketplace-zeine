import { AuthenticateUserUseCase } from "@/app/functions/authenticate-user"
import { CreateUserUseCase } from "@/app/functions/create-user"
import { GetUserByIdUseCase } from "@/app/functions/get-user-by-id"
import { env } from "@/env"
import { DrizzleUsersRepository } from "../http/repositories/drizzle/drizzle-users-repository"
import { JwtTokenGenerator } from "../http/repositories/token/jwt-token-generator"

export function makeCreateUserUseCase() {
    const usersRepository = new DrizzleUsersRepository()
    const createUserUseCase = new CreateUserUseCase(usersRepository)

    return createUserUseCase
}

export function makeGetUserByIdUseCase() {
    const usersRepository = new DrizzleUsersRepository()
    const getUserByIdUseCase = new GetUserByIdUseCase(usersRepository)

    return getUserByIdUseCase
}

export function makeAuthenticateUserUseCase() {
    const usersRepository = new DrizzleUsersRepository()
    const tokenGenerator = new JwtTokenGenerator(env.JWT_SECRET_KEY)
    const authenticateUserUseCase = new AuthenticateUserUseCase(usersRepository, tokenGenerator)

    return authenticateUserUseCase
}