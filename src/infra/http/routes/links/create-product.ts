import { createProductInput } from "@/app/functions/create-product";
import { ProductCategory } from "@/app/types/ProductCategory";
import { ProductStatus } from "@/app/types/ProductStatus";
import { makeCreateProductUseCase } from "@/infra/factories/make-products-use-case";
import type { FastifyPluginAsyncZod, ZodTypeProvider } from "fastify-type-provider-zod";
import { z } from "zod";

export const createProductRoute: FastifyPluginAsyncZod = async app => {
    app.withTypeProvider<ZodTypeProvider>().post(
        '/:userId/products/create',
        {
            onRequest: [app.authenticate],
            schema: {
                summary: 'Create product route.',
                description: 'Create a new product.',
                tags: ['Product'],
                body: z.object({
                    title: z.string(),
                    description: z.string(),
                    price: z.number(),
                    category: z.enum(ProductCategory),
                    image: z.string().optional(),
                    status: z.enum(ProductStatus).default(ProductStatus.PUBLISHED)
                }),
                response: {
                    201: z
                        .object({
                            message: z.string(),
                            newProduct: z.object({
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
                        .describe('Product created successfully.'),
                },
            },
        },
        async (request, reply) => {
            const {
                title,
                description,
                price,
                category,
                image,
                status
            } = createProductInput.parse(request.body)
            const { userId } = request.params as { userId: number }

            const createProductUseCase = makeCreateProductUseCase()

            const result = await createProductUseCase.execute({
                title,
                description,
                price,
                category,
                image,
                status
            }, { userId })

            return reply.status(201).send({
                message: 'Product created successfully.',
                newProduct: {
                    id: result.newProduct.id,
                    public_id: result.newProduct.public_id,
                    user_id: result.newProduct.user_id,
                    image: result.newProduct.image,
                    category: result.newProduct.category,
                    title: result.newProduct.title,
                    description: result.newProduct.description,
                    price_in_cents: result.newProduct.price_in_cents,
                    status: result.newProduct.status,
                    published_at: result.newProduct.published_at
                }
            })
        }
    )
}