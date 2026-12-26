"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import Logo from "./Logo";
import LanguageSwitcher from "./LanguageSwitcher";

type NavLink = {
  href: string;
  label: string;
  /**
   * Full literal class strings so Tailwind's scanner picks them up.
   * `mobile` colours the two-column menu below lg, arranged as a
   * checkerboard so no two neighbouring blocks share a colour.
   * `desktop` colours the single nine-column bar from lg up.
   */
  mobile: string;
  desktop: string;
  hover: string;
  /** Colour of the active-page underline */
  bar: string;
  /** Sister-site link: opens the other site, never marked active. */
  external?: boolean;
  /** Tooltip for sister-site links. */
  title?: string;
};

const LINKS_EN: NavLink[] = [
  { href: "/", label: "Home", mobile: "bg-orange text-white", desktop: "lg:bg-orange lg:text-white", hover: "hover:brightness-105", bar: "bg-purple-dark" },
  { href: "/schools", label: "Schools", mobile: "bg-teal text-white", desktop: "lg:bg-teal lg:text-white", hover: "hover:brightness-110", bar: "bg-white" },
  { href: "/camps", label: "Camps", mobile: "bg-purple text-white", desktop: "lg:bg-purple lg:text-white", hover: "hover:brightness-110", bar: "bg-white" },
  { href: "/activities", label: "Activities", mobile: "bg-green text-purple-dark", desktop: "lg:bg-green lg:text-purple-dark", hover: "hover:brightness-110", bar: "bg-purple-dark" },
  { href: "/blog", label: "Guides", mobile: "bg-orange text-white", desktop: "lg:bg-orange lg:text-white", hover: "hover:brightness-110", bar: "bg-white" },
  { href: "/contact", label: "Contact", mobile: "bg-teal text-white", desktop: "lg:bg-teal lg:text-white", hover: "hover:brightness-110", bar: "bg-white" },
  { href: "/contact#advertise", label: "Advertise With Us", mobile: "bg-purple-dark text-white", desktop: "lg:bg-purple-dark lg:text-white", hover: "hover:brightness-150", bar: "bg-white" },
  { href: "https://www.bkkfamilies.com", label: "Bangkok ↗", mobile: "bg-sand text-purple-dark", desktop: "lg:bg-sand lg:text-purple-dark", hover: "hover:brightness-95", bar: "bg-purple-dark", external: true, title: "BKK Families, our sister site for Bangkok" },
  { href: "https://www.phuketfamilies.com", label: "Phuket ↗", mobile: "bg-orange-50 text-purple-dark", desktop: "lg:bg-orange-50 lg:text-purple-dark", hover: "hover:brightness-95", bar: "bg-purple-dark", external: true, title: "Phuket Families, our sister site for Phuket" },
];

type NavLang = "en" | "th" | "zh";

/**
 * Thai and Chinese menus. Same colours and order as English; links point at
 * the translated pages, and Guides points at the English blog (the guides are
 * English only), so the label says so.
 */
const NAV_TEXT: Record<"th" | "zh", { labels: string[]; titles: string[]; tagline: string; menu: string; close: string; home: string }> = {
  th: {
    labels: ["หน้าแรก", "โรงเรียน", "แคมป์", "กิจกรรม", "คู่มือ (อังกฤษ)", "ติดต่อ", "ลงโฆษณา", "กรุงเทพฯ ↗", "ภูเก็ต ↗"],
    titles: ["BKK Families เว็บไซต์พี่น้องของเราสำหรับกรุงเทพฯ", "Phuket Families เว็บไซต์พี่น้องของเราสำหรับภูเก็ต"],
    tagline: "เส้นทางเชียงใหม่ของคุณ",
    menu: "เมนู",
    close: "ปิด",
    home: "/th",
  },
  zh: {
    labels: ["首页", "学校", "假期营", "亲子活动", "指南（英文）", "联系我们", "广告合作", "曼谷 ↗", "普吉 ↗"],
    titles: ["BKK Families，我们的曼谷姐妹网站", "Phuket Families，我们的普吉姐妹网站"],
    tagline: "你的清迈路线图",
    menu: "菜单",
    close: "关闭",
    home: "/zh",
  },
};

/** English hrefs that have a translated page; the rest (the blog, sister sites) stay as they are. */
const TRANSLATED = new Set(["/", "/schools", "/camps", "/activities", "/contact", "/contact#advertise"]);

function linksFor(lang: NavLang): NavLink[] {
  if (lang === "en") return LINKS_EN;
  const t = NAV_TEXT[lang];
  let ext = 0;
  return LINKS_EN.map((l, i) => ({
    ...l,
    label: t.labels[i],
    href: TRANSLATED.has(l.href) ? (l.href === "/" ? `/${lang}` : `/${lang}${l.href}`) : l.href,
    ...(l.external ? { title: t.titles[ext++] } : {}),
  }));
}

export default function Nav({
  lang = "en",
  twins,
}: {
  lang?: NavLang;
  /** English paths with a Thai or Chinese twin, for the language switcher. Omit a language to hide it. */
  twins?: Partial<Record<"th" | "zh", string[]>>;
}) {
  const LINKS = linksFor(lang);
  const home = lang === "en" ? "/" : NAV_TEXT[lang].home;
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  // Close the phone menu whenever the page changes.
  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  const isActive = (href: string) => {
    const path = href.split("#")[0];
    if (path === home) return pathname === home;
    if (path.endsWith("/contact")) return pathname === path;
    return pathname.startsWith(path);
  };

  return (
    <header className="sticky top-0 z-50 bg-white shadow-sm">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3">
        <Link href={home} className="flex shrink-0 items-center gap-2 sm:gap-2.5">
          <Logo size={36} />
          <span className="whitespace-nowrap font-heading text-base font-bold text-purple-dark min-[400px]:text-lg sm:text-xl">
            Chiang Mai Families
          </span>
        </Link>
        <p className="hidden text-sm font-extrabold uppercase tracking-widest text-purple-dark lg:block">
          {lang === "en" ? "Your Chiang Mai Roadmap" : NAV_TEXT[lang].tagline}
        </p>
        <div className="flex items-center gap-2 sm:gap-3">
        <LanguageSwitcher lang={lang} twins={twins} />
        <button
          type="button"
          onClick={() => setOpen((o) => !o)}
          aria-expanded={open}
          aria-controls="main-nav"
          aria-label={lang === "en" ? "Menu" : NAV_TEXT[lang].menu}
          className="flex items-center gap-2 rounded-full border-2 border-purple-dark px-3 py-1.5 text-sm font-bold uppercase tracking-wide text-purple-dark sm:px-4 lg:hidden"
        >
          <span aria-hidden="true" className="flex w-4 flex-col gap-[3px]">
            <span className={`h-0.5 bg-purple-dark transition ${open ? "translate-y-[5px] rotate-45" : ""}`} />
            <span className={`h-0.5 bg-purple-dark transition ${open ? "opacity-0" : ""}`} />
            <span className={`h-0.5 bg-purple-dark transition ${open ? "-translate-y-[5px] -rotate-45" : ""}`} />
          </span>
          <span className="hidden sm:inline">
            {lang === "en" ? (open ? "Close" : "Menu") : open ? NAV_TEXT[lang].close : NAV_TEXT[lang].menu}
          </span>
        </button>
        </div>
      </div>

      <nav
        id="main-nav"
        aria-label="Main"
        className={`${open ? "grid" : "hidden"} grid-cols-2 border-b-[3px] border-white lg:grid lg:grid-cols-9`}
      >
        {LINKS.map((l) => {
          const active = !l.external && isActive(l.href);
          if (l.external) {
            return (
              <a
                key={l.href}
                href={l.href}
                title={l.title}
                className={`relative flex items-center justify-center px-1 py-4 text-center text-sm font-bold uppercase tracking-tight transition lg:px-2 lg:py-3 lg:text-[0.7rem] xl:tracking-wide ${l.mobile} ${l.desktop} ${l.hover}`}
              >
                {l.label}
              </a>
            );
          }
          return (
            <Link
              key={l.href}
              href={l.href}
              aria-current={active ? "page" : undefined}
              className={`relative flex items-center justify-center px-1 py-4 text-center text-sm font-bold uppercase tracking-tight transition lg:px-2 lg:py-3 lg:text-[0.7rem] xl:tracking-wide ${l.mobile} ${l.desktop} ${l.hover}`}
            >
              {l.label}
              {active && (
                <span
                  className={`absolute inset-x-0 bottom-0 h-1 ${l.bar}`}
                  aria-hidden="true"
                />
              )}
            </Link>
          );
        })}
      </nav>
    </header>
  );
}
