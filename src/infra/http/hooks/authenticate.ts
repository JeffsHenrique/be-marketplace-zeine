import type { FastifyRequest } from "fastify";
import type { TokenGenerator } from "../repositories/token-generator";
import { UnauthorizedError } from "../routes/errors/unauthorized-error";

export function makeAuthenticateHook(tokenGenerator: TokenGenerator) {
    return async function authenticate(
        request: FastifyRequest,
    ) {
        try {
            const authHeader = request.headers.authorization

            if (!authHeader) {
                throw new UnauthorizedError()
            }

            const [, token] = authHeader.split('Bearer ')

            if (!token) {
                throw new UnauthorizedError()
            }

            const payload = await tokenGenerator.verify(token)

            request.user = {
                public_id: payload.public_id as string,
                email: payload.email as string,
                name: payload.name as string
            }
        } catch (error) {
            if (error instanceof UnauthorizedError) {
                throw new UnauthorizedError()
            }

            throw new UnauthorizedError()
        }
    }
}