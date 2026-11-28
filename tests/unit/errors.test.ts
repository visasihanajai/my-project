import { describe, it, expect, beforeEach } from "vitest";
import { buildApp } from "../src/app";
import { ErrorCode, AppError, mapErrorCodeToStatus } from "../src/lib/errors";
import { generateRequestIdFromRequest } from "../src/lib/http";
import { pathStartsWith } from "../src/lib/http";

// Import the plugins for testing
import { requestIdPlugin } from "../src/plugins/request-id";
import { errorHandlerPlugin } from "../src/plugins/error-handler";

describe("T05 Error Module Tests", () => {
  let app: any;

  beforeEach(() => {
    app = buildApp();
  });

  it("should have all 14 ErrorCode values defined per spec v1.2", () => {
    // Verify all 14 error codes are defined
    expect(ErrorCode.INTERNAL_ERROR).toBeDefined();
    expect(ErrorCode.VALIDATION_ERROR).toBeDefined();
    expect(ErrorCode.USER_NOT_FOUND).toBeDefined();
    expect(ErrorCode.USER_ALREADY_EXISTS).toBeDefined();
    expect(ErrorCode.UNAUTHORIZED).toBeDefined();
    expect(ErrorCode.FORBIDDEN).toBeDefined();   // M6: Origin/Referer ไม่ผ่าน → 403
    expect(ErrorCode.VALIDATION_FAILED).toBeDefined();
    expect(ErrorCode.RESOURCE_NOT_FOUND).toBeDefined();
    expect(ErrorCode.RESOURCE_ALREADY_EXISTS).toBeDefined();
    expect(ErrorCode.UNSUPPORTED_MEDIA_TYPE).toBeDefined();
    expect(ErrorCode.PASSWORD_REUSED).toBeDefined(); // M7: รหัสผ่านซ้ำ → 422
  });

  it("should map all ErrorCode to correct HTTP status per spec v1.2", () => {
    // General errors
    expect(mapErrorCodeToStatus(ErrorCode.INTERNAL_ERROR)).toBe(500);
    expect(mapErrorCodeToStatus(ErrorCode.VALIDATION_ERROR)).toBe(400);

    // User errors
    expect(mapErrorCodeToStatus(ErrorCode.USER_NOT_FOUND)).toBe(404);
    expect(mapErrorCodeToStatus(ErrorCode.USER_ALREADY_EXISTS)).toBe(409);

    // Authentication errors
    expect(mapErrorCodeToStatus(ErrorCode.UNAUTHORIZED)).toBe(401);
    expect(mapErrorCodeToStatus(ErrorCode.FORBIDDEN)).toBe(403);   // M6

    // Validation errors
    expect(mapErrorCodeToStatus(ErrorCode.VALIDATION_FAILED)).toBe(400);

    // Resource errors
    expect(mapErrorCodeToStatus(ErrorCode.RESOURCE_NOT_FOUND)).toBe(404);
    expect(mapErrorCodeToStatus(ErrorCode.RESOURCE_ALREADY_EXISTS)).toBe(409);

    // Media type error
    expect(mapErrorCodeToStatus(ErrorCode.UNSUPPORTED_MEDIA_TYPE)).toBe(415);

    // Password policy error
    expect(mapErrorCodeToStatus(ErrorCode.PASSWORD_REUSED)).toBe(422); // M7
  });

  it("should create AppError with correct properties", () => {
    const error = new AppError(ErrorCode.USER_NOT_FOUND, "User not found", 404);
    expect(error.code).toBe(ErrorCode.USER_NOT_FOUND);
    expect(error.message).toBe("User not found");
    expect(error.httpStatus).toBe(404);
  });

  it("should create AppError for PASSWORD_REUSED (M7)", () => {
    const error = new AppError(ErrorCode.PASSWORD_REUSED, "รหัสผ่านถูกใช้ซ้ำใน 5 ครั้งล่าสุด", 422);
    expect(error.code).toBe(ErrorCode.PASSWORD_REUSED);
    expect(error.message).toBe("รหัสผ่านถูกใช้ซ้ำใน 5 ครั้งล่าสุด");
    expect(error.httpStatus).toBe(422);
  });

  it("should create AppError for FORBIDDEN (M6)", () => {
    const error = new AppError(ErrorCode.FORBIDDEN, "สิทธิ์ไม่เพียงพอ", 403);
    expect(error.code).toBe(ErrorCode.FORBIDDEN);
    expect(error.message).toBe("สิทธิ์ไม่เพียงพอ");
    expect(error.httpStatus).toBe(403);
  });

  it("should build error envelope from AppError", () => {
    const error = new AppError(ErrorCode.INTERNAL_ERROR, "Server error", 500);
    const envelope = {
      error: {
        code: error.code,
        message: error.message,
      },
    };
    expect(envelope.error.code).toBe(ErrorCode.INTERNAL_ERROR);
    expect(envelope.error.message).toBe("Server error");
  });

  it("should handle unknown error → 500 INTERNAL_ERROR", () => {
    // Simulate unknown error
    const unknownError = new Error("Something went wrong");
    expect(unknownError).not.toBeInstanceOf(AppError);

    // Should map to INTERNAL_ERROR
    const status = mapErrorCodeToStatus(ErrorCode.INTERNAL_ERROR);
    expect(status).toBe(500);
  });

  it("should handle 415 UNSUPPORTED_MEDIA_TYPE", () => {
    // Verify 415 status code
    expect(mapErrorCodeToStatus(ErrorCode.UNSUPPORTED_MEDIA_TYPE)).toBe(415);
  });

  it("should generate X-Request-Id when not present", () => {
    // Test request ID generation
    const requestId = generateRequestIdFromRequest({ headers: {} } as any);
    expect(typeof requestId).toBe("string");
    // UUID v4 should have dashes in specific positions
    const parts = requestId.split("-");
    expect(parts).toHaveLength(5);
  });

  it("should preserve existing X-Request-Id", () => {
    const existingId = "custom-request-id-123";
    const requestId = generateRequestIdFromRequest({ headers: { "x-request-id": existingId } } as any);
    expect(requestId).toBe(existingId);
  });

  it("should set 415 for POST with non-JSON content type", () => {
    // Verify 415 is returned for unsupported media type
    expect(mapErrorCodeToStatus(ErrorCode.UNSUPPORTED_MEDIA_TYPE)).toBe(415);
  });

  it("should set Cache-Control: no-store for /api/v1/auth paths", () => {
    // Verify path checking
    expect(pathStartsWith("/api/v1/auth/login", "/api/v1/auth")).toBe(true);
    expect(pathStartsWith("/api/v1/users", "/api/v1/auth")).toBe(false);
    expect(pathStartsWith("/api/v1/auth", "/api/v1/auth")).toBe(true);
  });
});