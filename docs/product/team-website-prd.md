# PRD: Website Giới Thiệu Team (PM, BA, FE, BE)

**Date:** 2026-11-30
**Status:** draft
**Owner:** Stakeholder / PM
**Source:** [user-story-team-website.md](../user-story/user-story-team-website.md)

## Problem
Đối tác, nhà tuyển dụng và khách hàng tiềm năng hiện chưa có một điểm truy cập tập trung để tìm hiểu tổng quan về đội ngũ (gồm 4 vai trò cốt lõi: PM, BA, FE, BE), đánh giá năng lực/dự án tiêu biểu của từng thành viên và liên hệ hợp tác. Việc chia sẻ thông tin rời rạc hoặc hardcode trực tiếp lên giao diện tĩnh gây khó khăn khi cập nhật hồ sơ thành viên về sau.

## Target user
- **Khách truy cập bên ngoài:** Đối tác kinh doanh, nhà tuyển dụng, khách hàng tiềm năng đang cần đánh giá năng lực team và tìm đầu mối liên hệ phù hợp.

## Success metrics
| Metric | Baseline | Target |
|--------|----------|--------|
| Tỷ lệ phiên truy cập xem chi tiết ít nhất 1 thành viên | unknown (chưa có web) | ≥ 40% |
| Thời gian tải trang (LCP) trên Desktop & Mobile | N/A | < 2.5s |
| Tỷ lệ lỗi hiển thị / API khi lọc & mở chi tiết | N/A | 0% (có fallback thân thiện khi API lỗi) |

## MVP scope — the core journey
**Core Journey:** Khách truy cập mở website → đọc thông tin tổng quan Team (Hero/About) → xem dự án mẫu được tóm tắt từ GitHub Project → lọc danh sách 4 thành viên (`PM`, `BA`, `FE`, `BE`) được tải từ Backend API → nhấn **Xem chi tiết** một thành viên để xem kinh nghiệm, dự án tiêu biểu và liên kết liên hệ. Khu vực liên hệ chung hiển thị email `thien.nhan.tran.0808@gmail.com`.

### P0 User Stories
1. **US-01 (P0): Tổng quan Team (Hero / About Section)**
   - **Story:** As a khách truy cập, I want to xem tên team, slogan, mô tả ngắn và nút CTA ngay đầu trang so that tôi hiểu nhanh định hướng của team và đi tới danh sách thành viên/liên hệ.
   - **Acceptance criteria:**
     - [ ] Hiển thị tên team, slogan và mô tả ngắn gọn về định hướng làm việc.
     - [ ] Có nút CTA điều hướng mượt xuống khu vực danh sách thành viên hoặc khu vực liên hệ.
   - **Priority:** P0 (MVP)

2. **US-02 (P0): Backend API quản lý & cung cấp dữ liệu thành viên**
   - **Story:** As a Frontend / Hệ thống, I want to lấy danh sách và chi tiết 4 thành viên qua Backend API so that dữ liệu không bị hardcode trên giao diện và dễ cập nhật về sau.
   - **Acceptance criteria:**
     - [ ] API trả về đầy đủ 4 thành viên tương ứng với 4 vai trò `PM`, `BA`, `FE`, `BE`.
     - [ ] Hỗ trợ lọc theo `role` và lấy chi tiết thành viên theo `id` (bao gồm kinh nghiệm, dự án tiêu biểu, link liên hệ).
     - [ ] Trả về mã lỗi chuẩn (400/404) khi tham số không hợp lệ hoặc không tìm thấy thành viên.
   - **Priority:** P0 (MVP)

3. **US-03 (P0): Hiển thị danh sách 4 thành viên & Trạng thái tải/lỗi**
   - **Story:** As a khách truy cập, I want to xem danh sách 4 thẻ thành viên từ API với đầy đủ thông tin cơ bản so that tôi nắm nhanh năng lực từng vai trò mà không gặp lỗi giao diện khi mạng chậm.
   - **Acceptance criteria:**
     - [ ] Hiển thị đủ 4 thẻ thành viên (`PM`, `BA`, `FE`, `BE`), mỗi thẻ gồm: Ảnh đại diện, Họ tên, Vai trò, Bio ngắn, Tags kỹ năng.
     - [ ] Hiển thị skeleton/loading khi API đang tải và thông báo lỗi thân thiện (kèm nút thử lại) khi API lỗi, không vỡ layout.
   - **Priority:** P0 (MVP)

4. **US-04 (P0): Xem hồ sơ chi tiết thành viên**
   - **Story:** As a khách truy cập, I want to nhấn vào thẻ thành viên hoặc nút "Xem chi tiết" so that tôi xem được kinh nghiệm, dự án tiêu biểu và link liên hệ (LinkedIn/GitHub/Email).
   - **Acceptance criteria:**
     - [ ] Nhấn vào thẻ hoặc nút **Xem chi tiết** mở giao diện chi tiết (Modal hoặc trang chi tiết) của đúng thành viên đó.
     - [ ] Hiển thị đầy đủ kinh nghiệm, dự án tiêu biểu và các liên kết liên hệ hoạt động đúng.
   - **Priority:** P0 (MVP)

5. **US-05 (P0): Lọc theo vai trò & Responsive đa thiết bị**
   - **Story:** As a khách truy cập trên Desktop hoặc Mobile, I want to lọc thành viên theo vai trò (`All`, `PM`, `BA`, `FE`, `BE`) trên giao diện gọn gàng so that tôi dễ dàng tìm đúng người cần xem trên mọi màn hình.
   - **Acceptance criteria:**
     - [ ] Bộ lọc hỗ trợ 5 tùy chọn: `All`, `PM`, `BA`, `FE`, `BE` và cập nhật danh sách chính xác.
     - [ ] Desktop hiển thị dạng lưới 2 hoặc 4 cột; Mobile hiển thị 1 cột, không tràn ngang, dễ thao tác chạm.
   - **Priority:** P0 (MVP)

## Later phases
- **P1 — Form gửi tin nhắn liên hệ trực tiếp:** Cho phép gửi tin nhắn qua form thay vì chỉ link Email/LinkedIn (chờ chốt Q1).
- **P1 — Mở rộng portfolio:** Thêm nhiều dự án chung của cả nhóm sau MVP; MVP có một dự án mẫu lấy từ backlog.
- **P2 — Trang quản trị (Admin CMS):** Giao diện CRUD để cập nhật thông tin thành viên trực tiếp không cần sửa seed/DB; MVP dùng seed data.

## Out of scope
- Hệ thống đăng nhập/đăng ký cho khách truy cập (không cần thiết cho website giới thiệu).
- Đa ngôn ngữ (i18n) và Blog/Tuyển dụng (giữ MVP tinh gọn trong 1 tuần).

## Decided
- **Q1:** MVP hiển thị email liên hệ chung `thien.nhan.tran.0808@gmail.com`; form liên hệ trực tiếp để P1.
- **Q2:** Sản phẩm là website profile giới thiệu team, gồm tổng quan, hồ sơ thành viên và dự án mẫu lấy từ backlog Project.
- **Q3:** MVP dùng seed data minh họa suy ra từ backlog GitHub Project cho 4 vai trò; Admin CMS để P2; thay mẫu bằng thông tin thật đã được duyệt trước khi ra mắt.

## Open questions & assumptions
| ID | Question | Default if unanswered | Decides | Status |
|---|---|---|---|---|
| Q1 | Có cần form gửi tin nhắn liên hệ trực tiếp trên web hay chỉ hiển thị link Email/LinkedIn? | Hiển thị email liên hệ chung trong MVP; form liên hệ đưa vào P1 | Stakeholder / BA | ✅ decided |
| Q2 | Website cần đóng vai trò gì? | Website profile giới thiệu team, hồ sơ thành viên và dự án mẫu lấy từ backlog Project | Stakeholder / PM | ✅ decided |
| Q3 | Admin CMS hay seed data ở MVP, và nguồn dữ liệu mẫu là gì? | Dùng seed data mẫu theo vai trò/backlog GitHub Project; Admin CMS để P2; thay nội dung mẫu bằng hồ sơ được duyệt trước khi ra mắt | Stakeholder / PM | ✅ decided |

