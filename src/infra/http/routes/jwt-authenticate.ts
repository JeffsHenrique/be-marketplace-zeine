import { env } from "@/env";
import fCookie from '@fastify/cookie';
import fjwt from '@fastify/jwt';
import type { FastifyInstance } from "fastify";
import { makeAuthenticateHook } from "../hooks/authenticate";
import { JwtTokenGenerator } from "../repositories/token/jwt-token-generator";

export const initializeJWT = (app: FastifyInstance) => {
    const tokenGenerator = new JwtTokenGenerator(env.JWT_SECRET_KEY)
    const authenticate = makeAuthenticateHook(tokenGenerator)

    app.register(fjwt, {
        secret: env.JWT_SECRET_KEY
    })

    app.addHook('preHandler', (request, _, next) => {
        request.jwt = app.jwt
        return next()
    })

    app.register(fCookie, {
        secret: env.COOKIE_SECRET,
        hook: 'preHandler'
    })

    app.decorate('authenticate', authenticate)
}