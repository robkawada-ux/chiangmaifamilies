import type { Metadata } from "next";
import "../globals.css";
import RootShell from "@/components/i18n/RootShell";
import { SITE, SITE_NAME } from "@/lib/seo";
import { ZH_LAUNCHED } from "@/lib/i18n";

export const metadata: Metadata = {
  metadataBase: new URL(SITE),
  title: {
    default: "Chiang Mai Families 清迈家庭指南：国际学校与家庭生活",
    template: `%s | ${SITE_NAME}`,
  },
  description:
    "按区域、课程和学费比较清迈的国际学校，并提供假期营和亲子活动信息。",
  // Pages set their own robots too; this is the safety net for any page that forgets.
  robots: ZH_LAUNCHED ? { index: true, follow: true } : { index: false, follow: true },
};

export default function ZhRootLayout({ children }: { children: React.ReactNode }) {
  return <RootShell lang="zh">{children}</RootShell>;
}
