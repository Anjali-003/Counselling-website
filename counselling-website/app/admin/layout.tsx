import type { Metadata } from "next";
import { Geist } from "next/font/google";

const geist = Geist({
  variable: "--font-geist",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
});

export const metadata: Metadata = {
  title: { default: "Admin panel | HRLLEKHA CREATIONS", template: "%s | Admin panel" },
  description: "Manage appointment requests and contact messages.",
  robots: { index: false, follow: false },
};

export default function AdminRootLayout({ children }: { children: React.ReactNode }) {
  return <div className={`${geist.variable} admin-root min-h-screen flex-1 bg-adm-bg text-white`}>{children}</div>;
}
