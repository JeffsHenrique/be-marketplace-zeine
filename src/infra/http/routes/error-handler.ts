import type { FastifyInstance } from "fastify";
import { BadRequestError } from "./errors/bad-request-error";
import { ResourceAlreadyExistsError } from "./errors/resource-already-exists-error";
import { ResourceNotFoundError } from "./errors/resource-not-found-error";
import { UnauthorizedError } from "./errors/unauthorized-error";

type FastifyErrorHandler = FastifyInstance['errorHandler']

export const errorHandler: FastifyErrorHandler = (error, _, reply) => {
    if (error instanceof BadRequestError) {
        return reply.status(400).send({ error: error.message })
    }

    if (error instanceof UnauthorizedError) {
        return reply.status(401).send({ error: error.message })
    }

    if (error instanceof ResourceNotFoundError) {
        return reply.status(404).send({ error: error.message })
    }

    if (error instanceof ResourceAlreadyExistsError) {
        return reply.status(409).send({ error: error.message })
    }

    console.error(error)
    return reply.status(500).send({ error: 'Internal Server Error!' })
}