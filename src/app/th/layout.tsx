import type { Metadata } from "next";
import "../globals.css";
import RootShell from "@/components/i18n/RootShell";
import { SITE, SITE_NAME } from "@/lib/seo";
import { TH_LAUNCHED } from "@/lib/i18n";

export const metadata: Metadata = {
  metadataBase: new URL(SITE),
  title: {
    default: "Chiang Mai Families: โรงเรียนนานาชาติและชีวิตครอบครัวในเชียงใหม่",
    template: `%s | ${SITE_NAME}`,
  },
  description:
    "เปรียบเทียบโรงเรียนนานาชาติในเชียงใหม่ตามพื้นที่ หลักสูตร และค่าเล่าเรียน พร้อมแคมป์ปิดเทอมและกิจกรรมสำหรับเด็ก",
  // Pages set their own robots too; this is the safety net for any page that forgets.
  robots: TH_LAUNCHED ? { index: true, follow: true } : { index: false, follow: true },
};

export default function ThRootLayout({ children }: { children: React.ReactNode }) {
  return <RootShell lang="th">{children}</RootShell>;
}
