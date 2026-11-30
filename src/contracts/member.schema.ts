import { z } from "zod";

export const RoleEnum = z.enum(["PM", "BA", "FE", "BE"]);
export type Role = z.infer<typeof RoleEnum>;

export const MemberSummarySchema = z.object({
  id: z.string().min(1),
  name: z.string().min(1),
  role: RoleEnum,
  avatarUrl: z.string().url().nullable(),
  shortBio: z.string().min(1),
  skills: z.array(z.string()),
});

export const MemberDetailSchema = MemberSummarySchema.extend({
  experience: z.array(z.string()),
  featuredProjects: z.array(
    z.object({
      name: z.string().min(1),
      description: z.string().min(1),
      url: z.string().url().optional(),
    }),
  ),
  contacts: z.object({
    email: z.string().email().optional(),
    linkedin: z.string().url().optional(),
    github: z.string().url().optional(),
  }),
});

export const MemberListResponseSchema = z.object({
  members: z.array(MemberSummarySchema),
});
export const MemberDetailResponseSchema = z.object({
  member: MemberDetailSchema,
});

export type MemberSummary = z.infer<typeof MemberSummarySchema>;
export type MemberDetail = z.infer<typeof MemberDetailSchema>;

