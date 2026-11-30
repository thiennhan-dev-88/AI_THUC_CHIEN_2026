import { NextResponse } from "next/server";
import { MemberDetailSchema } from "@/contracts/member.schema";
import { memberRepository } from "@/data/members";

export async function GET(_request: Request, context: { params: Promise<{ id: string }> }) {
  const { id } = await context.params;
  const member = await memberRepository.getById(id);
  if (!member) return NextResponse.json({ error: "Không tìm thấy thành viên." }, { status: 404 });

  const parsed = MemberDetailSchema.safeParse(member);
  if (!parsed.success) return NextResponse.json({ error: "Dữ liệu hồ sơ chưa hợp lệ." }, { status: 500 });
  return NextResponse.json({ member: parsed.data });
}

