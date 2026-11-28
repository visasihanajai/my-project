import { describe, it, expect, beforeEach } from "vitest";
import config from "../src/config";
import process from "process";

// Mock process.env before each test
beforeEach(() => {
  // Clear all environment variables
  for (const key of Object.keys(process.env)) {
    delete process.env[key];
  }
});

describe("T02 Config Tests", () => {
  it("should validate all required environment variables", () => {
    // Set all required env vars
    process.env.DATABASE_URL = "postgresql://localhost:5432/test";
    process.env.SESSION_COOKIE_SECURE = "false";
    process.env.PUBLIC_BASE_URL = "http://localhost:3000";
    process.env.TRUST_PROXY = "false";
    process.env.NODE_ENV = "development";
    process.env.PORT = "3000";
    process.env.LOG_LEVEL = "info";
    process.env.RATE_LIMIT_STORE = "memory";

    // Should not throw
    expect(() => {
      // Re-validate config
      const cfg = config;
      expect(cfg.DATABASE_URL).toBeDefined();
      expect(cfg.PORT).toBe(3000);
      expect(cfg.NODE_ENV).toBe("development");
    }).not.toThrow();
  });

  it("should throw when DATABASE_URL is missing", () => {
    // Don't set DATABASE_URL
    expect(() => {
      const cfg = config;
    }).toThrow("DATABASE_URL");
  });

  it("should throw when production + SESSION_COOKIE_SECURE=false", () => {
    // Set production mode with insecure cookie
    process.env.NODE_ENV = "production";
    process.env.SESSION_COOKIE_SECURE = "false";
    process.env.DATABASE_URL = "postgresql://localhost:5432/test";
    process.env.PUBLIC_BASE_URL = "http://localhost:3000";
    process.env.TRUST_PROXY = "false";
    process.env.PORT = "3000";
    process.env.LOG_LEVEL = "info";
    process.env.RATE_LIMIT_STORE = "memory";

    // Should throw because production + cookie not secure
    expect(() => {
      const cfg = config;
    }).toThrow("SESSION_COOKIE_SECURE");
  });

  it("should handle TRUST_PROXY as boolean", () => {
    process.env.TRUST_PROXY = "true";
    process.env.DATABASE_URL = "postgresql://localhost:5432/test";
    process.env.PUBLIC_BASE_URL = "http://localhost:3000";
    process.env.SESSION_COOKIE_SECURE = "false";
    process.env.NODE_ENV = "development";
    process.env.PORT = "3000";
    process.env.LOG_LEVEL = "info";
    process.env.RATE_LIMIT_STORE = "memory";

    expect(() => {
      const cfg = config;
      expect(cfg.TRUST_PROXY).toBe(true);
    }).not.toThrow();
  });

  it("should handle TRUST_PROXY as number", () => {
    process.env.TRUST_PROXY = "1";
    process.env.DATABASE_URL = "postgresql://localhost:5432/test";
    process.env.PUBLIC_BASE_URL = "http://localhost:3000";
    process.env.SESSION_COOKIE_SECURE = "false";
    process.env.NODE_ENV = "development";
    process.env.PORT = "3000";
    process.env.LOG_LEVEL = "info";
    process.env.RATE_LIMIT_STORE = "memory";

    expect(() => {
      const cfg = config;
      expect(cfg.TRUST_PROXY).toBe(1);
    }).not.toThrow();
  });
});