import { createUserInput } from "@/app/functions/create-user";
import { makeCreateUserUseCase } from "@/infra/factories/make-user-use-case";
import type { FastifyPluginAsyncZod, ZodTypeProvider } from "fastify-type-provider-zod";
import { z } from "zod";
import { BadRequestError } from "../errors/bad-request-error";
import { ResourceAlreadyExistsError } from "../errors/resource-already-exists-error";

export const createUserRoute: FastifyPluginAsyncZod = async app => {
    app.withTypeProvider<ZodTypeProvider>().post(
        '/create-user',
        {
            schema: {
                summary: 'Create user route.',
                description: 'Create a new user.',
                tags: ['User'],
                body: z.object({
                    name: z.string({ message: 'O nome é obrigatório.' }),
                    email: z.email({ message: 'O email é obrigatório.' }),
                    password: z.string().min(6, { message: 'A senha deve conter no mínimo 6 caracteres.' }),
                    telephone_number: z.string().optional()
                }),
                response: {
                    201: z
                        .object({
                            message: z.string(),
                            newUser: z.object({
                                name: z.string(),
                                email: z.string(),
                                telephone_number: z.string().optional()
                            })
                        })
                        .describe('User created successfully'),

                    400: z
                        .object({
                            message: z.string()
                        })
                        .describe('Bad request'),

                    409: z.object({
                        message: z.string()
                    })
                        .describe('User already exists'),

                },
            },
        },
        async (request, reply) => {
            try {
                const { name, email, password, telephone_number } = createUserInput.parse(request.body)

                const createUserUseCase = makeCreateUserUseCase()

                const result = await createUserUseCase.execute({
                    name,
                    email,
                    password,
                    telephone_number,
                })

                return reply.status(201).send({
                    message: 'User created successfully.',
                    newUser: {
                        name: result.newUser.name,
                        email: result.newUser.email,
                        telephone_number: result.newUser.telephone_number ?? undefined
                    }
                })
            } catch (error) {
                if (error instanceof BadRequestError) {
                    return reply.status(400).send({ message: error.message })
                }

                if (error instanceof ResourceAlreadyExistsError) {
                    return reply.status(409).send({ message: error.message })
                }

                console.error(error)
            }
        }
    )
}