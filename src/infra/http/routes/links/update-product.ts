import { updateProductInput } from "@/app/functions/update-product";
import { ProductCategory } from "@/app/types/ProductCategory";
import { ProductStatus } from "@/app/types/ProductStatus";
import { makeUpdateProductUseCase } from "@/infra/factories/make-products-use-case";
import type { FastifyPluginAsyncZod, ZodTypeProvider } from "fastify-type-provider-zod";
import { z } from "zod";

export const updateProductRoute: FastifyPluginAsyncZod = async app => {
    app.withTypeProvider<ZodTypeProvider>().put(
        '/:userId/products/:id',
        {
            schema: {
                summary: 'Update a product.',
                description: 'Update a product by id.',
                tags: ['Product'],
                body: z.object({
                    title: z.string().optional(),
                    description: z.string().optional(),
                    price: z.number().optional(),
                    category: z.enum(ProductCategory).optional(),
                    image: z.string().optional(),
                    status: z.enum(ProductStatus).default(ProductStatus.PUBLISHED).optional()
                }),
                response: {
                    200: z
                        .object({
                            updatedProduct: z.object({
                                id: z.number(),
                                public_id: z.string(),
                                user_id: z.number(),
                                image: z.string(),
                                category: z.string(),
                                title: z.string(),
                                description: z.string(),
                                price_in_cents: z.number(),
                                status: z.string(),
                                published_at: z.date().nullable()
                            })
                        })
                        .describe('Product updated successfully.')
                },
            },
        },
        async (request, reply) => {
            const { userId, id } = request.params as { userId: number, id: number }

            const {
                title,
                description,
                price,
                category,
                image,
                status
            } = updateProductInput.parse(request.body)

            const updateProductUseCase = makeUpdateProductUseCase()

            const result = await updateProductUseCase.execute({
                title,
                description,
                price,
                category,
                image,
                status
            }, { userId, productId: id })

            return reply.status(200).send({
                updatedProduct: {
                    id: result.updatedProduct.id,
                    public_id: result.updatedProduct.public_id,
                    user_id: result.updatedProduct.user_id,
                    image: result.updatedProduct.image,
                    category: result.updatedProduct.category,
                    title: result.updatedProduct.title,
                    description: result.updatedProduct.description,
                    price_in_cents: result.updatedProduct.price_in_cents,
                    status: result.updatedProduct.status,
                    published_at: result.updatedProduct.published_at
                }
            })
        }
    )
}