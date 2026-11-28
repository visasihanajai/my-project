import { describe, it, expect } from "vitest";
import { buildApp } from "../src/app";

describe("T01 Smoke Test", () => {
  it("should return Fastify instance from buildApp", async () => {
    const app = buildApp();
    expect(app).toBeDefined();
    // Verify it's a Fastify instance by checking for a method
    expect(typeof app.ready).toBe("function");
    expect(typeof app.close).toBe("function");
  });
});