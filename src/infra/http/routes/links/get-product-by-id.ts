import { makeGetProductByIdUseCase } from "@/infra/factories/make-products-use-case";
import type { FastifyPluginAsyncZod, ZodTypeProvider } from "fastify-type-provider-zod";
import { z } from "zod";

export const getProductByIdRoute: FastifyPluginAsyncZod = async app => {
    app.withTypeProvider<ZodTypeProvider>().get(
        '/:userId/products/:id',
        {
            schema: {
                summary: 'Get product by id route.',
                description: 'Get a product by id.',
                tags: ['Product'],
                response: {
                    200: z
                        .object({
                            product: z.object({
                                id: z.number(),
                                public_id: z.string(),
                                user_id: z.number(),
                                image: z.string(),
                                category: z.string(),
                                title: z.string(),
                                description: z.string(),
                                price_in_cents: z.number(),
                                status: z.string(),
                                created_at: z.date(),
                                published_at: z.date().nullable()
                            })
                        })
                        .describe('Product found successfully.'),

                    404: z.object({
                        message: z.string()
                    })
                        .describe('Product not found'),
                },
            },
        },
        async (request, reply) => {
            const { userId, id } = request.params as { userId: number, id: number }

            const getProductByIdUseCase = makeGetProductByIdUseCase()

            const data = await getProductByIdUseCase.execute({ userId, productId: id })

            return reply.status(200).send({
                product: {
                    id: data.product.id,
                    public_id: data.product.public_id,
                    user_id: data.product.user_id,
                    image: data.product.image,
                    category: data.product.category,
                    title: data.product.title,
                    description: data.product.description,
                    price_in_cents: data.product.price_in_cents,
                    status: data.product.status,
                    created_at: data.product.created_at,
                    published_at: data.product.published_at
                }
            })
        }
    )
}