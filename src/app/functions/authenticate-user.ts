import type { TokenGenerator } from "@/infra/http/repositories/token-generator";
import type { UsersRepository } from "@/infra/http/repositories/users-repository";
import { UnauthorizedError } from "@/infra/http/routes/errors/unauthorized-error";
import bcrypt from 'bcryptjs';
import z from "zod";

export const authenticateUserInput = z.object({
    email: z.email({ message: 'O email é obrigatório' }),
    password: z.string().min(6, { message: 'A senha deve conter no mínimo 6 caracteres.' })
})

type AuthenticateUserInput = z.infer<typeof authenticateUserInput>

type AuthenticateUserOutput = {
    token: string
}

export class AuthenticateUserUseCase {
    constructor(
        private usersRepository: UsersRepository,
        private tokenGenerator: TokenGenerator
    ) { }

    async execute(input: AuthenticateUserInput): Promise<AuthenticateUserOutput> {
        const { email, password } = authenticateUserInput.parse(input)

        const user = await this.usersRepository.findUserByEmail(email)

        const isPasswordCorrect = user && (
            await bcrypt.compare(
                password,
                user.password_hash
            )
        )

        if (!user || !isPasswordCorrect) {
            throw new UnauthorizedError()
        }

        const payload = {
            public_id: user.public_id,
            email: user.email,
            name: user.name
        }

        const token = await this.tokenGenerator.generate(payload)

        return {
            token
        }
    }
}