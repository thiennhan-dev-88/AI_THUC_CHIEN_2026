# Design: Team Introduction Website (MVP)

**Date:** 2026-11-30
**Status:** proposed
**Stack:** TypeScript + Next.js (App Router) + React + Tailwind CSS + Zod + Docker

## Problem
Xây dựng website giới thiệu thông tin tổng quan của team và hồ sơ chi tiết 4 thành viên (`PM`, `BA`, `FE`, `BE`) với dữ liệu động từ Backend API, tải nhanh, responsive trên Desktop/Mobile và dễ mở rộng ở các sprint sau.

## Design
Kiến trúc Modular Monolith gọn nhẹ gồm 2 thành phần chính chạy trong cùng một Docker container (hoặc tách service nếu cần mở rộng ở P2):
1. **Frontend Web App (Next.js + React + Tailwind CSS):**
   - `HeroSection`: hiển thị tên team, slogan, mô tả ngắn, CTA scroll xuống `#team`.
   - `TeamSection`: quản lý state lọc (`ALL`, `PM`, `BA`, `FE`, `BE`), fetch dữ liệu từ Backend API, xử lý Loading Skeleton & Error State (kèm nút Retry).
   - `MemberDetailModal` (hoặc `/members/[id]`): hiển thị kinh nghiệm, dự án tiêu biểu, link liên hệ.
   - `FeaturedProjectSection`: tóm tắt một dự án mẫu theo sprint backlog; `TeamContactSection`: hiển thị email liên hệ chung bằng `mailto:`.
2. **Backend API (`/api/members`, `/api/members/[id]`):**
   - Đọc dữ liệu từ tầng Repository (MVP dùng JSON/SQLite seed data qua interface `MemberRepository` để dễ chuyển sang PostgreSQL/Admin CMS ở P2).
   - Validate request/response bằng `zod` schema dùng chung.

```mermaid
flowchart LR
    User["Khách truy cập (Desktop/Mobile)"] --> UI["Next.js Frontend (Tailwind CSS)"]
    UI -->|"GET /api/members?role=..."| API["Backend API Routes (TypeScript + Zod)"]
    UI -->|"GET /api/members/:id"| API
    API --> Repo["MemberRepository (Seed JSON / DB)"]
```

## Language choices
| Component | Language | Why this one | Type gate in CI |
|---|---|---|---|
| Frontend UI | TypeScript | Sanctioned language cho browser, chia sẻ trực tiếp Zod schema với API | `tsc --noEmit` |
| Backend API | TypeScript (Node LTS) | IO-bound BFF/CRUD nhỏ, dùng chung type/zod schema với Frontend giúp giảm 1 build lane ở MVP | `tsc --noEmit` |

## Contracts
Nguồn sự thật (Single Source of Truth) đặt tại `src/contracts/member.schema.ts` dùng **Zod**:
- `RoleEnum`: `'PM' | 'BA' | 'FE' | 'BE'`
- `MemberSummary`: `{ id, name, role, avatarUrl: string | null, shortBio, skills: string[] }`
- `MemberDetail`: kế thừa `MemberSummary` + `{ experience: string[], featuredProjects: { name, description, url? }[], contacts: { email?, linkedin?, github? } }`
- Endpoints:
  - `GET /api/members?role={ALL|PM|BA|FE|BE}` → `200 { members: MemberSummary[] }` | `400 { error }`
  - `GET /api/members/:id` → `200 { member: MemberDetail }` | `404 { error }`

## Test strategy
- **Unit tests (Vitest):**
  - Validate `MemberSchema` với dữ liệu hợp lệ và dữ liệu lỗi.
  - Test `MemberRepository.list(role)` và `getById(id)` với bộ seed data 4 thành viên.
- **Contract / API tests (Vitest):**
  - Gọi trực tiếp route handlers `GET /api/members` (tất cả + lọc từng role + role sai) và `GET /api/members/:id` (tồn tại + 404).
- **Component tests (Vitest + React Testing Library):**
  - Render `TeamSection` với trạng thái loading, error fallback, và dữ liệu 4 thẻ thành viên.
  - Kiểm tra tương tác filter `All/PM/BA/FE/BE` và mở chi tiết thành viên.
- **E2E tests (Playwright — `/qa-e2e-test`):**
  - Happy path trên Desktop (1280×800) và Mobile (390×844): Hero CTA → Lọc vai trò → Xem chi tiết thành viên → Kiểm tra link liên hệ.

## Delivery slices
1. **Slice 1 (Contract-first):** Định nghĩa Zod schemas (`MemberSummary`, `MemberDetail`), interface `MemberRepository` và seed data 4 thành viên (`PM`, `BA`, `FE`, `BE`).
2. **Slice 2 (Backend):** Implement `GET /api/members` & `GET /api/members/:id` + unit/API contract tests. *(Blocked by Slice 1)*
3. **Slice 3 (Frontend Shell):** Dựng layout tổng thể, Responsive grid & Hero/About section với CTA. *(Parallel with Slice 1/2)*
4. **Slice 4 (Frontend List & Filter):** Tích hợp API danh sách thành viên, bộ lọc `All/PM/BA/FE/BE`, trạng thái Loading/Error + component tests. *(Blocked by Slice 1, Slice 3)*
5. **Slice 5 (Frontend Detail):** Dựng giao diện xem chi tiết thành viên (kinh nghiệm, dự án tiêu biểu, link liên hệ) + component tests. *(Blocked by Slice 1, Slice 4)*
6. **Slice 6 (QA E2E):** Viết & chạy E2E test luồng hoàn chỉnh trên Desktop & Mobile, chụp ảnh bằng chứng. *(Blocked by Slice 2, Slice 5)*

## Deviations from the default stack
- Sử dụng TypeScript + Next.js API Routes thay vì Go + protobuf/grpc-gateway cho Backend vì đây là website giới thiệu quy mô nhỏ (2 read endpoints, 4 bản ghi ở MVP), việc dùng chung TypeScript + Zod giúp chia sẻ type trực tiếp và hoàn thành trong 1 sprint mà không cần duy trì 2 build lanes. Khi mở rộng sang Admin CMS/Auth phức tạp ở P2, có thể tách Backend sang Go + `.proto`.

## Rejected alternatives
- **Hardcode dữ liệu trong component React:** Bị loại vì vi phạm yêu cầu nghiệp vụ (AC4) về quản lý dữ liệu động qua Backend API.
- **Tách riêng Go gRPC service + PostgreSQL ngay từ MVP:** Bị loại vì quá nặng so với phạm vi 4 hồ sơ tĩnh/bán tĩnh ở Sprint 1.

