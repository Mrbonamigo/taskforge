import { FastifyError, FastifyReply, FastifyRequest } from "fastify";
import { AppError } from "./errors";
import { ZodError } from "zod";

export function errorHandler(
    error: FastifyError | AppError | ZodError | Error,
    request: FastifyRequest,
    reply: FastifyReply
) {
    // AppError — our custom errors
    if (error instanceof AppError) {
        return reply.code(error.statusCode).send({
            success: false,
            error: {
                code: error.code,
                message: error.message,
                details: error.details,
            },
        });
    }

    // ZodError — validation failures
    if (error instanceof ZodError) {
        const details: Record<string, string[]> = {};
        error.issues.forEach((issue) => {
            const path = issue.path.join(".");
            if (!details[path]) details[path] = [];
            details[path].push(issue.message);
        });
        return reply.code(400).send({
            success: false,
            error: {
                code: "VALIDATION_ERROR",
                message: "Request validation failed",
                details,
            },
        });
    }

    // Fastify errors (schema validation, etc)
    if ("statusCode" in error && (error as any).statusCode) {
        return reply.code((error as any).statusCode).send({
            success: false,
            error: {
                code: (error as any).code || "REQUEST_ERROR",
                message: error.message,
            },
        });
    }

    // Unknown errors — NEVER expose internals
    request.log.error(error, "Unhandled error");
    return reply.code(500).send({
        success: false,
        error: {
            code: "INTERNAL_ERROR",
            message: "An unexpected error occurred",
        },
    });
}