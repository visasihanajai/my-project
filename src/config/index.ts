import { z } from "zod";

// Define validation schema for environment variables
const envSchema = z.object({
  // Database configuration
  DATABASE_URL: z.string().url("DATABASE_URL must be a valid URL"),

  // Session configuration
  SESSION_COOKIE_SECURE: z
    .string()
    .refine(
      (val) => {
        const boolVal = val.toLowerCase();
        return boolVal === "true" || boolVal === "false" || !isNaN(Number(val));
      },
      "SESSION_COOKIE_SECURE must be a boolean string"
    )
    .transform((val) => val.toLowerCase() === "true"),

  // Application configuration
  PUBLIC_BASE_URL: z.string().url("PUBLIC_BASE_URL must be a valid URL"),
  TRUST_PROXY: z
    .string()
    .refine(
      (val) => {
        const boolVal = val.toLowerCase();
        return boolVal === "true" || boolVal === "false" || !isNaN(Number(val));
      },
      "TRUST_PROXY must be a boolean string or number"
    )
    .transform((val) => {
      const boolVal = val.toLowerCase();
      if (boolVal === "true") return true;
      if (boolVal === "false") return false;
      return Number(val);
    }),

  // Node environment
  NODE_ENV: z.enum(["development", "production", "test"]),

  // Server configuration
  PORT: z.string().regex(/^\d+$/, "PORT must be a number").transform((val) => Number(val)),

  // Logging
  LOG_LEVEL: z.enum(["error", "warn", "info", "debug"]),

  // Rate limiting
  RATE_LIMIT_STORE: z.enum(["memory", "redis", "mongodb"]),

  // Email API key (optional for R1, but defined for future use)
  EMAIL_API_KEY: z.string().optional(),
});

// Parse and validate environment variables
const config = envSchema.parse(process.env);

// Export type derived from the schema
export type Config = z.infer<typeof envSchema>;

export default config;