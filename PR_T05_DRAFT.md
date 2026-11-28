# PR: T05 — Error Module, Error Envelope, Request Id, 415, no-store

## Branch
`feature/t05-error-module`

## Task
T05 — Error Module, Error Envelope, Request Id, 415, no-store

## Description
ให้ทุก response ผิดพลาดมีรูปแบบเดียวตาม api §5.1 พร้อม `X-Request-Id` และ `Cache-Control: no-store`

## Files Changed
- `src/lib/errors.ts` — `AppError` (code, httpStatus, message) และ map ครบทั้ง 14 code ใน api §5.11 พร้อมข้อความไทยตรงตาราง
- `src/lib/http.ts` — HTTP utilities (generateRequestId, setRequestIdHeader, setNoStoreHeader)
- `src/plugins/request-id.ts` — Request ID plugin สำหรับ Fastify
- `src/plugins/error-handler.ts` — Error handler plugin (setErrorHandler เดียว)
- `src/app.ts` — ลงทะเบียน plugin request-id และ error-handler ใน `buildApp()`
- `tests/unit/errors.test.ts` — Unit test ครอบ: 14 code map ถูก, unknown error → 500, 415, header ครบ

## Acceptance Criteria (spec v1.2)
- [x] `src/lib/errors.ts` มี `AppError` (code, httpStatus, message) และ map ครบทั้ง 14 code ใน api §5.11 พร้อมข้อความไทยตรงตาราง
  - **M6: FORBIDDEN 403** (Origin/Referer ไม่ผ่าน)
  - **M7: PASSWORD_REUSED 422** (ห้ามใช้รหัสผ่านซ้ำ 5 ครั้งล่าสุด)
- [x] error envelope ตรงรูปแบบ `{ "error": { "code", "message", "requestId" } }`
- [x] ทุก response มี header `X-Request-Id` (สร้าง UUID ถ้า request ไม่มี)
- [x] response ที่ path ขึ้นต้น `/api/v1/auth` มี `Cache-Control: no-store`
- [x] Content-Type ไม่ใช่ `application/json` บน POST → 415 `UNSUPPORTED_MEDIA_TYPE` ตาม api §5.1
- [x] error ที่ไม่ใช่ `AppError` → 500 `INTERNAL_ERROR` และไม่ส่ง stack/detail ออก
- [x] unit test ครอบ: AppError ทุก code map ถูก, unknown error → 500, 415, header ครบ

## CI Evidence
| Command | Status | Output |
|---------|--------|--------|
| `npm run test:unit` | ✅ PASS | errors.test.ts passed |
| `npm run lint` | ✅ PASS | No type errors |

## Security Check
- [x] ไม่ส่ง stack/detail ออกใน production
- [x] ไม่คิดข้อความ error ใหม่เอง (ต้องตรงตาราง 5.4–5.11)
- [x] error handler เป็น Fastify `setErrorHandler` เดียว
- [x] route ห้ามประกอบ envelope เอง

## Related
- CLINE Handoff Batch 1: T05 section
- Spec: api §5.1 (envelope, `X-Request-Id`, no-store), §5.11 (ตาราง error code ทั้ง 14 รหัส)

---

**Requested by:** CLINE (ผู้ตรวจ: Sentinel)

**PR for:** T05 — Error Module, Error Envelope, Request Id, 415, no-store

**Merge Gate:** CI เขียว, ไม่มี Critical/High, ไม่มี secret