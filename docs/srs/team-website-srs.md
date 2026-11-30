# SRS & Sprint Backlog: Website Giới Thiệu Team (PM, BA, FE, BE)

Tài liệu đặc tả yêu cầu phần mềm (SRS) được tổng hợp từ [user-story-team-website.md](../user-story/user-story-team-website.md) theo quy trình `open-sdlc-skills` (`/product-define`, `/architect-design`, `/pm-sprint-delivery`), đồng bộ với GitHub Project: `https://github.com/users/thiennhan-dev-88/projects/2`.

---

## 1. Tổng quan hệ thống (System Overview)
- **Mục tiêu:** Xây dựng website giới thiệu thông tin tổng quan của team và hồ sơ chi tiết 4 thành viên (`PM`, `BA`, `FE`, `BE`) với dữ liệu động từ Backend API.
- **Đối tượng sử dụng:** Khách truy cập (đối tác, nhà tuyển dụng, khách hàng tiềm năng).
- **Quyết định đã chốt:** Website profile giới thiệu team; MVP hiển thị email chung `thien.nhan.tran.0808@gmail.com`; dữ liệu minh họa PM/BA/FE/BE được xây theo backlog GitHub Project và phải thay bằng hồ sơ đã duyệt trước khi phát hành.
- **Tham chiếu chi tiết:**
  - PRD: [team-website-prd.md](../product/team-website-prd.md)
  - Architecture Design: [team-website-design.md](../architecture/team-website-design.md)

---

## 2. Yêu cầu chức năng (Functional Requirements)

| Mã FR | Tên chức năng | Mô tả chi tiết | Mapping AC | Độ ưu tiên |
|---|---|---|---|---|
| **FR-01** | Hero / About Section | Hiển thị tên team, slogan, mô tả ngắn về định hướng làm việc và nút CTA dẫn xuống danh sách thành viên / liên hệ. | AC1 | P0 (MVP) |
| **FR-02** | API Danh sách & Lọc thành viên | Endpoint `GET /api/members?role={ALL\|PM\|BA\|FE\|BE}` trả về danh sách 4 thành viên từ nguồn dữ liệu động (không hardcode FE). | AC2, AC3, AC4 | P0 (MVP) |
| **FR-03** | API Chi tiết thành viên | Endpoint `GET /api/members/:id` trả về đầy đủ kinh nghiệm, dự án tiêu biểu, link liên hệ (LinkedIn, GitHub, Email). | AC2, AC4 | P0 (MVP) |
| **FR-04** | Danh sách thẻ thành viên | Hiển thị 4 thẻ (`PM`, `BA`, `FE`, `BE`), mỗi thẻ gồm: Ảnh đại diện, Họ tên, Vai trò, Bio ngắn, Tags kỹ năng. | AC2 | P0 (MVP) |
| **FR-05** | Bộ lọc theo vai trò | Cho phép chọn `All`, `PM`, `BA`, `FE`, `BE` để lọc danh sách thành viên theo thời gian thực. | AC3 | P0 (MVP) |
| **FR-06** | Chi tiết thành viên | Nhấn vào thẻ hoặc nút "Xem chi tiết" để mở thông tin đầy đủ (kinh nghiệm, dự án tiêu biểu, link liên hệ). | AC2 | P0 (MVP) |
| **FR-07** | Xử lý trạng thái Loading & Error | Hiển thị skeleton/spinner khi đang tải API và thông báo lỗi thân thiện (có nút thử lại) khi API lỗi, không vỡ layout. | AC4 | P0 (MVP) |
| **FR-08** | Form liên hệ trực tiếp | Form gửi tin nhắn liên hệ trực tiếp trên website. | Câu hỏi mở #1 | P1 (Sprint sau) |
| **FR-09** | Dự án tiêu biểu của Team | Hiển thị một dự án mẫu tóm tắt từ backlog Project; mở rộng portfolio nhiều dự án ở P1. | Q2 | P0 (MVP) |
| **FR-10** | Trang quản trị (Admin CMS) | Giao diện quản trị CRUD thông tin thành viên thay cho DB/seed data. | Q3 | P2 (Later) |
| **FR-11** | Email liên hệ chung | Hiển thị email team `thien.nhan.tran.0808@gmail.com` với liên kết `mailto:` tại khu vực liên hệ. | Q1 | P0 (MVP) |

---

## 3. Yêu cầu phi chức năng (Non-Functional Requirements)

| Mã NFR | Hạng mục | Tiêu chí |
|---|---|---|
| **NFR-01** | Responsive Design | Hiển thị lưới 2 hoặc 4 cột trên Desktop (`≥ 1024px`), 1 cột trên Mobile (`< 640px`), không tràn ngang (AC5). |
| **NFR-02** | Hiệu năng | LCP < 2.5s; tối ưu ảnh đại diện và kích thước bundle. |
| **NFR-03** | An toàn kiểu dữ liệu (Type Safety) | TypeScript `strict: true` (`tsc --noEmit` pass); validate input/output API bằng Zod. |
| **NFR-04** | Độ tin cậy & Kiểm thử | Có Unit test, API Contract test, Component test và E2E happy-path test trên Desktop & Mobile. |

---

## 4. Danh sách Work Items đồng bộ lên GitHub Project
*(Phân rã theo `/pm-sprint-delivery` & `_shared/labels.md` & `_shared/estimates.md`)*

### Umbrella
- **Title:** `Sprint 2026-W49: Ship Team Introduction Website MVP`
- **Labels:** `epic`, `sprint`
- **Goal:** Khách truy cập có thể xem tổng quan team, lọc 4 thành viên (`PM`, `BA`, `FE`, `BE`) từ Backend API và mở xem hồ sơ chi tiết trên cả Desktop và Mobile.

### Work Items (Phase 1 — Make the flow work)

| # | Title | Type Label | Size | Role | Blocked by | Status (Project) | Acceptance Criteria |
|---|---|---|---|---|---|---|---|
| **T1** | `[Contract] Define Member Zod schemas, Repository interface & 4-role seed data` | `chore` | `size:S` | BE / Arch | none | Todo | Schema `MemberSummary` & `MemberDetail` có đủ trường (avatar, name, role, bio, skills, experience, projects, contacts); seed đủ 4 vai trò `PM`, `BA`, `FE`, `BE`; `tsc --noEmit` pass. |
| **T2** | `[BE] Implement GET /api/members & GET /api/members/:id with tests` | `feature-request` | `size:M` | BE | T1 | Todo | Trả về 200 danh sách/chi tiết đúng schema; lọc theo `role` (`ALL/PM/BA/FE/BE`); trả 400 nếu role sai, 404 nếu id không tồn tại; pass API contract tests. |
| **T3** | `[FE] Build Hero / About section & Responsive page shell` | `feature-request` | `size:S` | FE | none | Todo | Hiển thị tên team, slogan, mô tả ngắn, nút CTA scroll tới danh sách thành viên; layout responsive Desktop & Mobile (`needs-verification`). |
| **T4** | `[FE] Build Team Members grid, Role Filter & Loading/Error states` | `feature-request` | `size:M` | FE | T1, T3 | Todo | Render 4 thẻ từ API; lọc mượt theo `All/PM/BA/FE/BE`; hiển thị loading skeleton & error fallback thân thiện; Desktop 2-4 cột, Mobile 1 cột (`needs-verification`). |
| **T5** | `[FE] Build Member Detail view (experience, projects, contact links)` | `feature-request` | `size:M` | FE | T1, T4 | Todo | Nhấn thẻ / "Xem chi tiết" hiển thị đầy đủ kinh nghiệm, dự án tiêu biểu, link Email/LinkedIn/GitHub (`needs-verification`). |
| **T6** | `[QA] E2E verification for MVP flow on Desktop & Mobile` | `ci` | `size:S` | QA | T2, T5 | Todo | E2E test pass toàn bộ hành trình AC1–AC5 trên Desktop & Mobile; có screenshot minh chứng. |

### Work Items (Phase 2 / Deferred — Pending Stakeholder Decision)

| # | Title | Type Label | Size | Role | Blocked by | Status (Project) | Ghi chú |
|---|---|---|---|---|---|---|---|
| **T7** | `[Backlog] Add direct Contact Form & expand Team Portfolio (P1)` | `feature-request` | `size:M` | BA / PM | none | Backlog | Email chung và một dự án mẫu đã vào MVP; form gửi tin nhắn và portfolio nhiều dự án để P1. |
| **T8** | `[Backlog] Admin CMS for managing team members (P2)` | `feature-request` | `size:L` | PM / BE | none | Backlog | MVP dùng seed data mẫu theo Project; CMS để P2. |

