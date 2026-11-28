import { FastifyRequest, FastifyReply } from "fastify";

// Interface for request options
interface RequestIdOptions {
  headerName?: string;
  generateId?: () => string;
}

// Default request ID plugin for Fastify
export const requestIdPlugin = (options: RequestIdOptions = {}) => {
  const {
    headerName = "X-Request-Id",
    generateId = (): string => uuidv4(),
  } = options;

  return {
    name: "request-id",
    async request(request: FastifyRequest, reply: FastifyReply, next) {
      // Get request ID from headers or generate new one
      const requestId = request.headers[headerName] || generateId();

      // Store request ID in request object for use in handlers
      request.requestId = requestId;

      // Set the header on the reply
      reply.header(headerName, requestId);

      await next();
    },
  };
};

// Import uuid for generating IDs
import { v4 as uuidv4 } from "uuid";