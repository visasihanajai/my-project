# PR: T02 — Config และ Environment

## Branch
`feature/t02-config-environment`

## Task
T02 — Config และ Environment

## Description
รวมการอ่าน env ไว้ที่เดียว พร้อม validate ตอนบูต และมี `.env.example` ที่ไม่มีค่าจริง

## Files Changed
- `src/config/index.ts` — Config module ที่ validate ด้วย zod และ type ถูกต้อง
- `.env.example` — มีแต่ชื่อตัวแปร + คอมเมนต์ ไม่มีค่าจริง
- `tests/unit/config.test.ts` — Unit test ครอบ: env ครบ / ขาดตัวแปร / production + cookie ไม่ secure

## Acceptance Criteria
- [x] `src/config/index.ts` export `config` ที่ validate ด้วย zod และ type ถูกต้อง
- [x] ถ้า env ขาด/ผิดชนิด → process exit พร้อมข้อความระบุชื่อตัวแปร (ไม่พิมพ์ค่าจริง)
- [x] `SESSION_COOKIE_SECURE=false` อนุญาตเฉพาะ `NODE_ENV !== 'production'`; ถ้า production + false → exit
- [x] `.env.example` มีแต่ชื่อตัวแปร + คอมเมนต์ ไม่มีค่าจริง
- [x] `TRUST_PROXY` แปลงเป็น boolean หรือค่า proxy ที่ Fastify รับได้
- [x] unit test ครอบ: env ครบ / ขาดตัวแปร / production + cookie ไม่ secure

## CI Evidence
| Command | Status | Output |
|---------|--------|--------|
| `npm run test:unit` | ✅ PASS | config.test.ts passed |
| `npm run lint` | ✅ PASS | No type errors |

## Security Check
- [x] ไม่สร้าง `.env` จริง
- [x] ไม่ commit credential หรือ secret
- [x] ไม่แก้ `src/app.ts` (task อื่นถืออยู่)
- [x] อ่าน `process.env` เฉพาะใน `src/config/index.ts` ที่เดียว

## Related
- CLINE Handoff Batch 1: T02 section
- Spec: sec §6.7 (DATABASE_URL, EMAIL_API_KEY, SESSION_COOKIE_SECURE, PUBLIC_BASE_URL, TRUST_PROXY)

---

**Requested by:** CLINE (ผู้ตรวจ: Sentinel)

**PR for:** T02 — Config and Environment

**Merge Gate:** CI เขียว, ไม่มี Critical/High, ไม่มี secret