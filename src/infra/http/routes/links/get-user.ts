import { makeGetUserByIdUseCase } from "@/infra/factories/make-user-use-case";
import type { FastifyPluginAsyncZod, ZodTypeProvider } from "fastify-type-provider-zod";
import { z } from "zod";

export const getUserByIdRoute: FastifyPluginAsyncZod = async app => {
    app.withTypeProvider<ZodTypeProvider>().get(
        '/user/:id',
        {
            schema: {
                summary: 'Get a user by id.',
                description: 'Get a specific user by id.',
                tags: ['User'],
                response: {
                    200: z
                        .object({
                            user: z.object({
                                id: z.number(),
                                public_id: z.string(),
                                name: z.string(),
                                email: z.string(),
                                telephone_number: z.string().optional(),
                                created_at: z.date(),
                                active: z.boolean()
                            })
                        })
                        .describe('User found successfully.'),

                    404: z.object({
                        message: z.string()
                    })
                        .describe('User not found'),
                },
            },
        },
        async (request, reply) => {
            const { id } = request.params as { id: number }

            const getUserByIdUseCase = makeGetUserByIdUseCase()

            const data = await getUserByIdUseCase.execute({ id })

            return reply.status(200).send({
                user: {
                    id: data.user.id,
                    public_id: data.user.public_id,
                    name: data.user.name,
                    email: data.user.email,
                    telephone_number: data.user.telephone_number ?? undefined,
                    created_at: data.user.created_at,
                    active: data.user.active
                }
            })
        }
    )
}