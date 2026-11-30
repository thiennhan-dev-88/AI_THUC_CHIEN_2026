import { NextRequest, NextResponse } from "next/server";
import { RoleEnum, MemberSummarySchema } from "@/contracts/member.schema";
import { memberRepository } from "@/data/members";

export async function GET(request: NextRequest) {
  const rawRole = request.nextUrl.searchParams.get("role") ?? "ALL";
  let role: "PM" | "BA" | "FE" | "BE" | undefined;

  if (rawRole.toUpperCase() !== "ALL") {
    const parsedRole = RoleEnum.safeParse(rawRole.toUpperCase());
    if (!parsedRole.success) {
      return NextResponse.json({ error: "role phải là ALL, PM, BA, FE hoặc BE." }, { status: 400 });
    }
    role = parsedRole.data;
  }

  const members = await memberRepository.list(role);
  const summaries = members.map(({ experience: _experience, featuredProjects: _projects, contacts: _contacts, ...summary }) => summary);
  const parsed = MemberSummarySchema.array().safeParse(summaries);
  if (!parsed.success) {
    return NextResponse.json({ error: "Dữ liệu thành viên chưa hợp lệ." }, { status: 500 });
  }
  return NextResponse.json({ members: parsed.data });
}

