import type { User } from "@/infra/http/repositories/drizzle/drizzle-types"
import type { UsersRepository } from "@/infra/http/repositories/users-repository"
import { ResourceNotFoundError } from "@/infra/http/routes/errors/resource-not-found-error"

interface GetUserByIdRequest {
    id: number
}

interface GetUserByIdResponse {
    user: User
}

export class GetUserByIdUseCase {
    constructor(private usersRepository: UsersRepository) { }

    async execute({ id }: GetUserByIdRequest): Promise<GetUserByIdResponse> {
        const user = await this.usersRepository.findUserById(id)

        if (!user) {
            throw new ResourceNotFoundError()
        }

        return {
            user
        }
    }
}