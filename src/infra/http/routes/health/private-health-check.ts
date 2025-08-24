import type { FastifyPluginAsyncZod, ZodTypeProvider } from "fastify-type-provider-zod";
import { z } from "zod";

export const privateHealthCheckRoute: FastifyPluginAsyncZod = async app => {
    app.withTypeProvider<ZodTypeProvider>().get(
        '/private/ping',
        {
            onRequest: [app.authenticate],
            schema: {
                summary: 'Private Health check route.',
                description: 'Check if the server is running and if it is private.',
                tags: ['Private Health'],
                response: {
                    200: z
                        .object({
                            pong: z.boolean(),
                            user: z.object({
                                public_id: z.string(),
                                email: z.email(),
                                name: z.string()
                            }).optional()
                        })
                        .describe('OK'),
                    401: z.
                        object({
                            message: z.string()
                        })
                        .describe('Unauthorized')
                },
            },
        },
        async (request, reply) => {
            try {
                const user = request.user as { public_id: string, email: string, name: string } | undefined

                await reply.status(200).send({ pong: true, user })
            } catch (error) {
                console.error(error)
                throw error
            }
        }
    )
}