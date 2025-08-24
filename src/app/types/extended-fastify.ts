import type { JWT } from "@fastify/jwt";

declare module 'fastify' {
    type payload = {
        public_id: string;
        email: string;
        name: string;
    }

    interface FastifyRequest {
        jwt: JWT,
        payload: payload
    }

    interface FastifyInstance {
        authenticate: (request: FastifyRequest, reply: FastifyReply) => Promise<void>
    }
}