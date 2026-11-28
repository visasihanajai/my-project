import { FastifyReply, FastifyRequest } from "fastify";
import { buildErrorEnvelope, ErrorCode, AppError, mapErrorCodeToStatus, getThaiMessage } from "../lib/errors";
import { setRequestIdHeader, setNoStoreHeader } from "../lib/http";

// Error handler plugin for Fastify
export const errorHandlerPlugin = () => {
  return {
    name: "error-handler",
    async errorHandler(error: Error, request: FastifyRequest, reply: FastifyReply) {
      // Generate or get request ID
      const requestId = request.requestId || uuidv4();

      // Check if error is AppError
      if (error instanceof AppError) {
        const httpStatus = mapErrorCodeToStatus(error.code);
        reply.status(httpStatus);

        // Set headers
        setRequestIdHeader(reply, requestId);

        // Set Cache-Control: no-store for auth paths
        if (pathStartsWith(request.routeOptions?.path || request.url.pathname, "/api/v1/auth")) {
          setNoStoreHeader(reply);
        }

        // Build error envelope
        const envelope = buildErrorEnvelope(error);
        envelope.error.requestId = requestId;

        reply.send(envelope);
        return;
      }

      // For non-AppError, return 500 INTERNAL_ERROR without stack/detail
      const httpStatus = 500;
      reply.status(httpStatus);

      // Set headers
      setRequestIdHeader(reply, requestId);

      // Set Cache-Control: no-store for auth paths
      if (pathStartsWith(request.routeOptions?.path || request.url.pathname, "/api/v1/auth")) {
        setNoStoreHeader(reply);
      }

      // Build generic error envelope without stack detail
      const envelope = buildErrorEnvelope(error);
      envelope.error.code = ErrorCode.INTERNAL_ERROR;
      envelope.error.message = "เกิดข้อผิดพลาดภายในเซิร์ฟเวอร์";
      envelope.error.requestId = requestId;

      reply.send(envelope);
    },
  };
};

// Helper function for path checking (reused from http.ts)
const pathStartsWith = (path: string, prefix: string): boolean => {
  return path.startsWith(prefix);
};

// Import uuid
import { v4 as uuidv4 } from "uuid";