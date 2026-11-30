import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "AI Thực Chiến | Team",
  description: "Gặp gỡ đội ngũ AI Thực Chiến và khám phá năng lực của từng thành viên.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="vi"><body>{children}</body></html>;
}

