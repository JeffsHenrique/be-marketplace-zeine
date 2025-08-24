import { env } from "@/env";
import fastifyAuth from '@fastify/auth';
import fastifyCors from "@fastify/cors";
import fastifySwagger from "@fastify/swagger";
import scalarUI from '@scalar/fastify-api-reference';
import fastify from "fastify";
import {
    serializerCompiler,
    validatorCompiler,
    type ZodTypeProvider
} from "fastify-type-provider-zod";
import { errorHandler } from "./routes/error-handler";
import { healthCheckRoute } from "./routes/health/health-check";
import { privateHealthCheckRoute } from "./routes/health/private-health-check";
import { initializeJWT } from "./routes/jwt-authenticate";
import { authenticateRoute } from "./routes/links/auth";
import { createProductRoute } from "./routes/links/create-product";
import { createUserRoute } from "./routes/links/create-user";
import { getProductByIdRoute } from "./routes/links/get-product-by-id";
import { getUserByIdRoute } from "./routes/links/get-user";
import { updateProductRoute } from "./routes/links/update-product";

export const app = fastify().withTypeProvider<ZodTypeProvider>()

app.setValidatorCompiler(validatorCompiler)
app.setSerializerCompiler(serializerCompiler)

app.setErrorHandler(errorHandler)

app.register(fastifyCors, {
    origin: "*",
    methods: ['GET', 'POST', 'PUT', 'DELETE', 'PATCH', 'OPTIONS']
})

initializeJWT(app)
app.register(fastifyAuth)

app.register(fastifySwagger, {
    openapi: {
        info: {
            title: "Marketplace API - Zeine INC - Backend",
            description: "Documentação da API do Marketplace - desafio técnico da Zeine INC",
            version: "1.0.0",
        },
        servers: [
            {
                url: `http://localhost:${env.PORT || 80}`
            }
        ]
    },
    hideUntagged: true,
})

app.get('/openapi.json', () => app.swagger())

app.register(scalarUI, {
    routePrefix: '/api-docs',
    configuration: {
        layout: 'modern',
        theme: 'bluePlanet'
    }
})

// routes

// health check
app.register(healthCheckRoute)

// PRIVATEROUTE
app.register(privateHealthCheckRoute)

// Links
// // User
app.register(createUserRoute)
app.register(getUserByIdRoute)

// // Product
app.register(createProductRoute)
app.register(getProductByIdRoute)
app.register(updateProductRoute)

// Authenticate
app.register(authenticateRoute)

// Gracefully shutdown
const listeners = ['SIGINT', 'SIGTERM']
listeners.forEach((signal) => {
    process.on(signal, async () => {
        await app.close()
        process.exit(0)
    })
})

app.listen({
    host: '0.0.0.0',
    port: env.PORT,
}).then(() => {
    console.log(`🚀 Server is running on ${env.PORT}`)
})