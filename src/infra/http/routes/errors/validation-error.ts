import type { FastifyError } from "fastify";

export class ValidationError extends Error implements FastifyError {
    statusCode: number;
    code: string;
    validation: any[]

    constructor(message: string, validation: any[] = []) {
        super(message)
        this.name = 'ValidationError'
        this.statusCode = 400
        this.code = 'FST_ERR_VALIDATION'
        this.validation = validation
    }
}

export class ResponseSerialization extends Error implements FastifyError {
    statusCode: number;
    code: string;
    validation: any[]

    constructor(message: string, validation: any[] = []) {
        super(message)
        this.name = 'ResponseSerialization'
        this.statusCode = 500
        this.code = 'FST_ERR_RESPONSE_SERIALIZATION'
        this.validation = validation
    }
}