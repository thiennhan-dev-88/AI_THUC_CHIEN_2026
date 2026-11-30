import type { MemberDetail, Role } from "@/contracts/member.schema";

// These are illustrative profiles derived from the GitHub Project backlog, not real biographies.
export const members: MemberDetail[] = [
  {
    id: "product-manager",
    name: "Product Manager · Mẫu",
    role: "PM",
    avatarUrl: null,
    shortBio: "Định hướng MVP, ưu tiên hành trình cốt lõi và kết nối mục tiêu sản phẩm với nhu cầu người dùng.",
    skills: ["Product strategy", "Sprint planning", "Stakeholder alignment"],
    experience: ["Phân rã mục tiêu website thành user story và tiêu chí nghiệm thu.", "Điều phối thứ tự triển khai giữa contract, API, giao diện và QA."],
    featuredProjects: [{ name: "AI Thực Chiến · Team Website MVP", description: "Dữ liệu mẫu theo Project: đưa thông tin team và hồ sơ 4 vai trò lên một hành trình web thống nhất." }],
    contacts: {},
  },
  {
    id: "business-analyst",
    name: "Business Analyst · Mẫu",
    role: "BA",
    avatarUrl: null,
    shortBio: "Làm rõ yêu cầu, hợp nhất acceptance criteria và mô tả luồng xem, lọc, liên hệ thành viên.",
    skills: ["Requirements", "User stories", "SRS documentation"],
    experience: ["Chuyển nhu cầu giới thiệu team thành yêu cầu chức năng và phi chức năng.", "Làm rõ hợp đồng dữ liệu cho danh sách và hồ sơ thành viên."],
    featuredProjects: [{ name: "AI Thực Chiến · Team Website MVP", description: "Dữ liệu mẫu theo Project: chuẩn hóa yêu cầu cho Hero, danh sách 4 vai trò, bộ lọc và hồ sơ chi tiết." }],
    contacts: {},
  },
  {
    id: "frontend-developer",
    name: "Frontend Developer · Mẫu",
    role: "FE",
    avatarUrl: null,
    shortBio: "Xây giao diện giới thiệu team gọn gàng, dễ thao tác trên desktop và điện thoại.",
    skills: ["Next.js", "TypeScript", "Responsive UI"],
    experience: ["Dựng Hero, thẻ thành viên và bộ lọc PM, BA, FE, BE.", "Thiết kế trạng thái loading, lỗi và hồ sơ chi tiết có thể truy cập."],
    featuredProjects: [{ name: "AI Thực Chiến · Team Website MVP", description: "Dữ liệu mẫu theo Project: giao diện responsive tải thành viên qua Backend API và hỗ trợ xem hồ sơ." }],
    contacts: {},
  },
  {
    id: "backend-developer",
    name: "Backend Developer · Mẫu",
    role: "BE",
    avatarUrl: null,
    shortBio: "Thiết kế hợp đồng dữ liệu và API rõ ràng để hồ sơ thành viên dễ cập nhật, hiển thị nhất quán.",
    skills: ["Next.js API", "Zod", "Data modeling"],
    experience: ["Định nghĩa schema MemberSummary và MemberDetail có kiểm tra kiểu.", "Cung cấp API danh sách, lọc theo vai trò và tra cứu hồ sơ theo ID."],
    featuredProjects: [{ name: "AI Thực Chiến · Team Website MVP", description: "Dữ liệu mẫu theo Project: cung cấp API có validate, lọc vai trò và phản hồi lỗi 400/404." }],
    contacts: {},
  },
];

export interface MemberRepository {
  list(role?: Role): Promise<MemberDetail[]>;
  getById(id: string): Promise<MemberDetail | undefined>;
}

export const memberRepository: MemberRepository = {
  async list(role) {
    return role ? members.filter((member) => member.role === role) : members;
  },
  async getById(id) {
    return members.find((member) => member.id === id);
  },
};

