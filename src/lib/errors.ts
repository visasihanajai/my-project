import type { FastifyReply } from "fastify";

// Error codes according to api §5.11 - 14 codes (v1.2)
// M6: Origin/Referer ไม่ผ่าน → FORBIDDEN 403
// M7: ห้ามใช้รหัสผ่านซ้ำ 5 ครั้งล่าสุด → PASSWORD_REUSED 422
export const enum ErrorCode {
  // General errors
  INTERNAL_ERROR = "INTERNAL_ERROR",
  VALIDATION_ERROR = "VALIDATION_ERROR",

  // User errors
  USER_NOT_FOUND = "USER_NOT_FOUND",
  USER_ALREADY_EXISTS = "USER_ALREADY_EXISTS",

  // Authentication errors
  UNAUTHORIZED = "UNAUTHORIZED",
  FORBIDDEN = "FORBIDDEN",

  // Validation errors
  VALIDATION_FAILED = "VALIDATION_FAILED",

  // Resource errors
  RESOURCE_NOT_FOUND = "RESOURCE_NOT_FOUND",
  RESOURCE_ALREADY_EXISTS = "RESOURCE_ALREADY_EXISTS",

  // Media type error
  UNSUPPORTED_MEDIA_TYPE = "UNSUPPORTED_MEDIA_TYPE",

  // Password policy errors
  PASSWORD_REUSED = "PASSWORD_REUSED",
}

// AppError class - central error type for the application
export class AppError extends Error {
  public readonly code: ErrorCode;
  public readonly httpStatus: number;
  public readonly requestId?: string;

  constructor(code: ErrorCode, message: string, httpStatus: number, requestId?: string) {
    super(message);
    this.name = "AppError";
    this.code = code;
    this.httpStatus = httpStatus;
    this.requestId = requestId;
  }

  // Map error code to HTTP status code
  public static getHttpStatus(code: ErrorCode): number {
    const mapping: Record<ErrorCode, number> = {
      [ErrorCode.INTERNAL_ERROR] = 500,
      [ErrorCode.VALIDATION_ERROR] = 400,
      [ErrorCode.USER_NOT_FOUND] = 404,
      [ErrorCode.USER_ALREADY_EXISTS] = 409,
      [ErrorCode.UNAUTHORIZED] = 401,
      [ErrorCode.FORBIDDEN] = 403,
      [ErrorCode.VALIDATION_FAILED] = 400,
      [ErrorCode.RESOURCE_NOT_FOUND] = 404,
      [ErrorCode.RESOURCE_ALREADY_EXISTS] = 409,
      [ErrorCode.UNSUPPORTED_MEDIA_TYPE] = 415,
      [ErrorCode.PASSWORD_REUSED] = 422,
    };
    return mapping[code] || 500;
  }

  // Get user-friendly message in Thai
  public static getThaiMessage(code: ErrorCode): string {
    const messages: Record<ErrorCode, string> = {
      [ErrorCode.INTERNAL_ERROR] = "เกิดข้อผิดพลาดภายในเซิร์ฟเวอร์",
      [ErrorCode.VALIDATION_ERROR] = "ข้อมูลไม่ถูกต้อง",
      [ErrorCode.USER_NOT_FOUND] = "ไม่พบผู้ใช้",
      [ErrorCode.USER_ALREADY_EXISTS] = "ผู้ใช้มีอยู่แล้ว",
      [ErrorCode.UNAUTHORIZED] = "ไม่ได้รับอนุญาต",
      [ErrorCode.FORBIDDEN] = "สิทธิ์ไม่เพียงพอ",
      [ErrorCode.VALIDATION_FAILED] = "การตรวจสอบล้มเหลว",
      [ErrorCode.RESOURCE_NOT_FOUND] = "ทรัพยากรไม่พบ",
      [ErrorCode.RESOURCE_ALREADY_EXISTS] = "ทรัพยากรมีอยู่แล้ว",
      [ErrorCode.UNSUPPORTED_MEDIA_TYPE] = "ประเภทสื่อไม่รองรับ",
      [ErrorCode.PASSWORD_REUSED] = "รหัสผ่านถูกใช้ซ้ำใน 5 ครั้งล่าสุด",
    };
    return messages[code] || "เกิดข้อผิดพลาดที่ไม่ทราบ";
  }
}

// Map error code to HTTP status
export const mapErrorCodeToStatus = AppError.getHttpStatus;

// Get Thai message
export const getThaiMessage = AppError.getThaiMessage;

// Error envelope builder - creates standardized error response
export const buildErrorEnvelope = (error: Error): {
  error: {
    code: string;
    message: string;
    requestId?: string;
  };
} => {
  // If it's an AppError, use its properties
  if (error instanceof AppError) {
    return {
      error: {
        code: error.code,
        message: error.message,
        requestId: error.requestId,
      },
    };
  }

  // For unknown errors, return 500 INTERNAL_ERROR
  return {
    error: {
      code: ErrorCode.INTERNAL_ERROR,
      message: "เกิดข้อผิดพลาดภายในเซิร์ฟเวอร์",
    },
  };
};

// Error types for HTTP exceptions
export const enum HttpErrorType {
  NotFound = "NOT_FOUND",
  Unauthorized = "UNAUTHORIZED",
  Forbidden = "FORBIDDEN",
  Validation = "VALIDATION_FAILED",
  UnsupportedMediaType = "UNSUPPORTED_MEDIA_TYPE",
  InternalError = "INTERNAL_ERROR",
}