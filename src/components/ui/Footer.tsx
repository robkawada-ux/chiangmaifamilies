import Link from "next/link";
import Logo from "./Logo";
import { CONTACT_EMAIL, SISTER_SITE } from "@/lib/seo";

type FooterLang = "en" | "th" | "zh";

const T: Record<FooterLang, {
  roadmap: string;
  blurb: string;
  explore: string;
  contact: string;
  links: [string, string][];
  advertise: string;
  also: (bkk: React.ReactNode, phuket: React.ReactNode) => React.ReactNode;
  rights: string;
}> = {
  en: {
    roadmap: "Your Chiang Mai Roadmap.",
    blurb: "Schools, guides and practical resources for families living in Chiang Mai, from the team behind BKK Families in Bangkok.",
    explore: "Explore",
    contact: "Contact",
    links: [
      ["/schools", "Schools"],
      ["/camps", "Holiday Camps"],
      ["/activities", "Things to Do"],
      ["/blog", "Guides"],
      ["/contact", "Contact"],
    ],
    advertise: "Advertising Opportunities →",
    also: (bkk, phuket) => (
      <>
        Also from us: {bkk}, schools, healthcare, camps and family life in {SISTER_SITE.city}, and {phuket} for families on the island.
      </>
    ),
    rights: "All rights reserved.",
  },
  th: {
    roadmap: "เส้นทางเชียงใหม่ของคุณ",
    blurb: "โรงเรียน คู่มือ และข้อมูลที่ใช้ได้จริงสำหรับครอบครัวที่อาศัยอยู่ในเชียงใหม่ จากทีมงานของ BKK Families ในกรุงเทพฯ",
    explore: "สำรวจ",
    contact: "ติดต่อ",
    links: [
      ["/th/schools", "โรงเรียน"],
      ["/th/camps", "แคมป์ปิดเทอม"],
      ["/th/activities", "กิจกรรมครอบครัว"],
      ["/blog", "คู่มือ (ภาษาอังกฤษ)"],
      ["/th/contact", "ติดต่อเรา"],
    ],
    advertise: "ลงโฆษณากับเรา →",
    also: (bkk, phuket) => (
      <>
        เว็บไซต์อื่นของเรา: {bkk} โรงเรียน การแพทย์ แคมป์ และชีวิตครอบครัวในกรุงเทพฯ และ {phuket} สำหรับครอบครัวในภูเก็ต
      </>
    ),
    rights: "สงวนลิขสิทธิ์",
  },
  zh: {
    roadmap: "你的清迈路线图。",
    blurb: "为在清迈生活的家庭整理的学校信息、指南和实用资源，由曼谷 BKK Families 团队制作。",
    explore: "浏览",
    contact: "联系",
    links: [
      ["/zh/schools", "学校"],
      ["/zh/camps", "假期营"],
      ["/zh/activities", "亲子活动"],
      ["/blog", "指南（英文）"],
      ["/zh/contact", "联系我们"],
    ],
    advertise: "广告合作 →",
    also: (bkk, phuket) => (
      <>
        我们的其他网站：{bkk}，涵盖曼谷的学校、医疗、假期营和家庭生活；以及面向普吉岛家庭的 {phuket}。
      </>
    ),
    rights: "版权所有。",
  },
};

export default function Footer({ lang = "en" }: { lang?: FooterLang }) {
  const t = T[lang];
  const prefix = lang === "en" ? "" : `/${lang}`;
  const bkk = (
    <a href={SISTER_SITE.url} className="font-semibold text-teal hover:text-white">
      {SISTER_SITE.name}
    </a>
  );
  const phuket = (
    <a href="https://www.phuketfamilies.com" className="font-semibold text-teal hover:text-white">
      Phuket Families
    </a>
  );
  return (
    <footer className="bg-purple-dark text-white">
      <div className="mx-auto max-w-6xl px-4 py-12">
        <div className="grid gap-8 md:grid-cols-3">
          <div>
            <div className="flex items-center gap-2">
              <Logo size={28} />
              <span className="font-heading text-lg font-bold">Chiang Mai Families</span>
            </div>
            <p className="mt-3 max-w-xs text-sm text-white/70">
              <span className="font-bold uppercase tracking-wide text-white">{t.roadmap}</span>{" "}
              {t.blurb}
            </p>
          </div>
          <div>
            <h3 className="font-heading text-sm font-bold uppercase tracking-wide text-orange">
              {t.explore}
            </h3>
            <ul className="mt-3 space-y-2 text-sm text-white/80">
              {t.links.map(([href, label]) => (
                <li key={href}>
                  <Link href={href} className="hover:text-white">{label}</Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h3 className="font-heading text-sm font-bold uppercase tracking-wide text-orange">
              {t.contact}
            </h3>
            <ul className="mt-3 space-y-2 text-sm text-white/80">
              <li>{CONTACT_EMAIL}</li>
              <li>
                <a
                  href="https://line.me/ti/p/~bachsuites"
                  className="hover:text-white"
                  target="_blank"
                  rel="noreferrer"
                >
                  LINE: bachsuites
                </a>
              </li>
              <li>
                <Link href={`${prefix}/contact#advertise`} className="font-semibold text-teal hover:text-white">
                  {t.advertise}
                </Link>
              </li>
            </ul>
          </div>
        </div>
        <div className="mt-10 rounded-xl bg-white/5 px-5 py-4 text-sm text-white/80">
          {t.also(bkk, phuket)}
        </div>
        <div className="mt-6 border-t border-white/10 pt-6 text-xs text-white/50">
          © {new Date().getFullYear()} Chiang Mai Families. {t.rights}
        </div>
      </div>
    </footer>
  );
}
