import type { User } from "@/infra/http/repositories/drizzle/drizzle-types";
import type { UsersRepository } from "@/infra/http/repositories/users-repository";
import { ResourceAlreadyExistsError } from "@/infra/http/routes/errors/resource-already-exists-error";
import { hash } from "bcryptjs";
import z from "zod";

export const createUserInput = z.object({
    name: z.string({ message: 'O nome é obrigatório.' }),
    email: z.email({ message: 'O email é obrigatório.' }),
    password: z.string().min(6, { message: 'A senha deve conter no mínimo 6 caracteres.' }),
    telephone_number: z.string().optional()
})

type CreateUserInput = z.infer<typeof createUserInput>

type CreateUserOutput = {
    newUser: User
}

export class CreateUserUseCase {
    constructor(private usersRepository: UsersRepository) { }

    async execute(input: CreateUserInput): Promise<CreateUserOutput> {
        const { name, email, password, telephone_number } = createUserInput.parse(input)

        const password_hash = await hash(password, 10)
        const user = await this.usersRepository.findUserByEmail(email)

        if (user) {
            throw new ResourceAlreadyExistsError()
        }

        const newUser = await this.usersRepository.createUser({
            name,
            email,
            password_hash,
            telephone_number: telephone_number ?? undefined
        })

        return {
            newUser,
        }
    }
}