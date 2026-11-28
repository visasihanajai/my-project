# คู่มือการสร้าง PR สำหรับ T01, T02, T05

## ขั้นตอนที่ 1: ติดตั้ง Git

ดาวน์โหลดและติดตั้ง Git สำหรับ Windows:
- https://git-scm.com/download/win

หลังติดตั้ง ให้เปิด PowerShell ใหม่แล้วตรวจสอบ:
```powershell
git --version
```

---

## ขั้นตอนที่ 2: รัน setup script

ใน PowerShell ให้รันคำสั่งดังนี้:

```powershell
cd e:\AI-Development\projects\my-project
.\setup-git-repo.bat
```

Script จะทำดังนี้:
1. `git init` — เริ่มต้น Git repository
2. `git add .` — เพิ่มไฟล์ทั้งหมด
3. `git commit -m "feat: T01 project structure + T02 config + T05 error module"` — commit ครั้งแรก
4. สร้าง branch ทั้ง 3 สาขา:
   - `feature/t01-project-structure`
   - `feature/t02-config-environment`
   - `feature/t05-error-module`

---

## ขั้นตอนที่ 3: Push ไปยัง remote repo

หลังจากรัน script แล้ว ให้ push แต่ละ branch ไปยัง remote repository (GitHub, GitLab, ฯลฯ):

```powershell
# Push T01 branch
git push origin feature/t01-project-structure

# Push T02 branch
git push origin feature/t02-config-environment

# Push T05 branch
git push origin feature/t05-error-module
```

---

## ขั้นตอนที่ 4: สร้าง PR 3 รายการ (1 task = 1 PR)

ใน GitHub/GitLab ให้สร้าง Pull Request ดังนี้:

| PR | Source Branch | Target Branch | PR Draft File |
|----|--------------|---------------|---------------|
| T01 | `feature/t01-project-structure` | `main` | `PR_T01_DRAFT.md` |
| T02 | `feature/t02-config-environment` | `main` | `PR_T02_DRAFT.md` |
| T05 | `feature/t05-error-module` | `main` | `PR_T05_DRAFT.md` |

**คำอธิบาย PR:** คัดลอกเนื้อหาจากไฟล์ `PR_*_DRAFT.md` ในแต่ละ task

---

## ขั้นตอนที่ 5: แจ้ง PR number / branch name / link ให้ CLINE

หลังจากสร้าง PR เรียบร้อยแล้ว กรุณาแจ้งข้อมูลดังนี้ให้ CLINE (ผม) ทราบ:

```
T01 PR: https://github.com/your-org/your-repo/pull/XXX (branch: feature/t01-project-structure)
T02 PR: https://github.com/your-org/your-repo/pull/XXX (branch: feature/t02-config-environment)
T05 PR: https://github.com/your-org/your-repo/pull/XXX (branch: feature/t05-error-module)
```

CLINE จะส่งต่อให้ Sentinel ตรวจตาม merge gate 14 ข้อ:
- CI เขียว (build, lint, test ผ่าน)
- ไม่มี Critical/High issues
- ไม่มี secret/exposed credentials
- AU1-AU20 checklist (สำหรับ auth)

---

## 📊 สถานะงานทั้งหมด (Batch 1)

| Task | สถานะ | ไฟล์หลัก |
|------|--------|-----------|
| **T01** | ✅ เสร็จสิ้น | `package.json`, `tsconfig.json`, `.gitignore`, `src/app.ts`, `vitest.config.ts`, `tests/unit/smoke.test.ts` |
| **T02** | ✅ เสร็จสิ้น | `src/config/index.ts`, `.env.example`, `tests/unit/config.test.ts` |
| **T05** | ✅ เสร็จสิ้น (แก้ delta แล้ว) | `src/lib/errors.ts` (14 code), `src/lib/http.ts`, `src/plugins/request-id.ts`, `src/plugins/error-handler.ts`, `src/app.ts`, `tests/unit/errors.test.ts` |

---

## ไฟล์ที่สร้างใหม่ทั้งหมด

| ไฟล์ | รายละเอียด |
|------|-------------|
| `package.json` | Project metadata + npm scripts |
| `tsconfig.json` | TypeScript config (ES2022, NodeNext, strict) |
| `.gitignore` | Git ignore patterns |
| `src/app.ts` | `buildApp()` with plugins registered |
| `vitest.config.ts` | Vitest configuration |
| `tests/unit/smoke.test.ts` | T01 smoke test |
| `src/config/index.ts` | T02 config with zod validation |
| `.env.example` | T02 env example (no real values) |
| `tests/unit/config.test.ts` | T02 config tests |
| `src/lib/errors.ts` | T05 AppError + 14 error codes |
| `src/lib/http.ts` | T05 HTTP utilities |
| `src/plugins/request-id.ts` | T05 request ID plugin |
| `src/plugins/error-handler.ts` | T05 error handler plugin |
| `tests/unit/errors.test.ts` | T05 error tests |
| `setup-git-repo.bat` | Git setup script |
| `PR_T01_DRAFT.md` | T01 PR description draft |
| `PR_T02_DRAFT.md` | T02 PR description draft |
| `PR_T05_DRAFT.md` | T05 PR description draft |
| `PR_CREATION_GUIDE.md` | คู่มือนี้ |
| `REQUIREMENTS.md` | เอกสารข้อกำหนด |
| `ARCHITECTURE.md` | เอกสารสถาปัตยกรรม |
| `TASKS.md` | เอกสารติดตามงาน |
| `CLINE_handoff_batch1.md` | ไฟล์ handoff (อ้างอิงจาก C:\Users\visa\OpenBot\Shared\ProjectPlan) |

---

กรุณาแจ้ง PR number / branch name / link เมื่อสร้าง PR เรียบร้อยแล้วครับ ผมจะส่งต่อให้ Sentinel ตรวจทันที