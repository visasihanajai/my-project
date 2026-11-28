import Fastify from "fastify";
import { requestIdPlugin } from "./plugins/request-id";
import { errorHandlerPlugin } from "./plugins/error-handler";

// Create Fastify instance with plugins
export const buildApp = (): Fastify => {
  const app = Fastify({
    logger: false,
  });

  // Register request ID plugin
  app.register(requestIdPlugin);

  // Register error handler plugin
  app.register(errorHandlerPlugin);

  // Health check route
  app.get("/health", async (request, reply) => {
    return { status: "ok" };
  });

  return app;
};

// Export the buildApp function for use in tests and server setup
export default buildApp;