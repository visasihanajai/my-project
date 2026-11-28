import { v4 as uuidv4 } from "uuid";

// Generate a unique request ID if not present
export const generateRequestId = (requestId?: string): string => {
  return requestId || uuidv4();
};

// Get request ID from request headers
export const getRequestIdFromRequest = (request: { headers: { ["x-request-id"]?: string } }): string => {
  return request.headers["x-request-id"] || uuidv4();
};

// Set request ID header on reply
export const setRequestIdHeader = (reply: { header: (name: string, value: string) => void }, requestId: string): void => {
  reply.header("X-Request-Id", requestId);
};

// Set Cache-Control: no-store header
export const setNoStoreHeader = (reply: { header: (name: string, value: string) => void }): void => {
  reply.header("Cache-Control", "no-store");
};

// Check if path starts with a given prefix
export const pathStartsWith = (path: string, prefix: string): boolean => {
  return path.startsWith(prefix);
};

// Validate content type is JSON
export const isJsonContentType = (contentType?: string): boolean => {
  if (!contentType) return false;
  const normalized = contentType.toLowerCase().trim();
  return normalized === "application/json" || normalized.startsWith("application/json;");
};

// Get HTTP status from error code
export const getStatusFromErrorCode = (code: string): number => {
  const statusMap: Record<string, number> = {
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
  };
  return statusMap[code] || 500;
};