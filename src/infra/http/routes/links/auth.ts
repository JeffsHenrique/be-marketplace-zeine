import { makeAuthenticateUserUseCase } from "@/infra/factories/make-user-use-case";
import type { FastifyPluginAsyncZod, ZodTypeProvider } from "fastify-type-provider-zod";
import { z } from "zod";
import { UnauthorizedError } from "../errors/unauthorized-error";

export const authenticateRoute: FastifyPluginAsyncZod = async app => {
    app.withTypeProvider<ZodTypeProvider>().post(
        '/auth',
        {
            schema: {
                summary: 'Authentication route.',
                description: 'Authenticate a user.',
                tags: ['Auth'],
                body: z.object({
                    email: z.string(),
                    password: z.string()
                }),
                response: {
                    200: z
                        .object({
                            token: z.string(),
                        })
                        .describe('User authenticated successfully.'),

                    401: z
                        .object({
                            message: z.string()
                        })
                        .describe('User not authenticated'),
                },
            },
        },
        async (request, reply) => {
            try {
                const { email, password } = request.body as { email: string, password: string }

                const authenticateUserUseCase = makeAuthenticateUserUseCase()

                const { token } = await authenticateUserUseCase.execute({ email, password })

                return reply.status(200).send({
                    token,
                })
            } catch (error) {
                if (error instanceof UnauthorizedError) {
                    return reply.status(401).send({ message: error.message })
                }

                console.error(error)
            }
        }
    )
}