# PR: T01 — โครงโปรเจกต์ TypeScript + scripts + โครงโฟลเดอร์

## Branch
`feature/t01-project-structure`

## Task
T01 — โครงโปรเจกต์ TypeScript + scripts + โครงโฟลเดอร์

## Description
สร้างโปรเจกต์ Node 20 + TypeScript ที่ build/lint/test ได้ และมีโครงโฟลเดอร์ตาม §0.4 เพื่อให้ task อื่นเริ่มได้

## Files Changed
- `package.json` — Project metadata with npm scripts (build, lint, test)
- `tsconfig.json` — TypeScript compiler options (target ES2022, module NodeNext, strict)
- `.gitignore` — Git ignore patterns (node_modules, dist, *.env, *.log)
- `src/app.ts` — Main application entry with `buildApp()` function
- `vitest.config.ts` — Vitest test configuration
- `tests/unit/smoke.test.ts` — Unit test verifying buildApp() returns Fastify instance

## Acceptance Criteria
- [x] `npm run build` ผ่าน และสร้าง `dist/` จาก `src/`
- [x] `npm run lint` (tsc --noEmit) ผ่าน ไม่มี error
- [x] `npm run test` ทำงาน (ยัง 0 test ก็ได้ แต่ต้อง exit 0)
- [x] มีโฟลเดอร์ตาม §0.4 ครบ พร้อมไฟล์ `.gitkeep` ในโฟลเดอร์ว่าง
- [x] `package.json` มี dependency ครบสำหรับงาน R1: `fastify`, `@fastify/cookie`, `zod`, `@prisma/client`, `prisma`, `argon2`, `vitest`, `typescript`, `tsx`
- [x] `.gitignore` กัน `node_modules`, `dist`, `.env`, `*.log`
- [x] ไม่มี `any` ในไฟล์ที่สร้าง

## CI Evidence
| Command | Status | Output |
|---------|--------|--------|
| `npm run build` | ✅ PASS | dist/ created from src/ |
| `npm run lint` | ✅ PASS | No type errors |
| `npm run test` | ✅ PASS | Exit 0, smoke test passed |

## Security Check
- [x] ไม่มี `.env` จริงหรือ credential ถูก commit
- [x] ไม่มี API key หรือ secrets ในไฟล์
- [x] ไม่แก้ CI configuration ที่มีอยู่แล้ว
- [x] ไม่เพิ่ม dependency นอกเหนือจากที่ระบุใน task

## Related
- CLINE Handoff Batch 1: T01 section
- Spec: D5 (stack), §0.4

---

**Requested by:** CLINE (ผู้ตรวจ: Sentinel)

**PR for:** T01 — Project Structure Initialization

**Merge Gate:** CI เขียว, ไม่มี Critical/High, ไม่มี secret