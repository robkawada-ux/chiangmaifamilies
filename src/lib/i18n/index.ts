import type { Metadata } from "next";
import { SITE, SITE_NAME, shareImage } from "@/lib/seo";
import type { Lang, TrLang } from "./labels";
import type { SchoolTr, ActivityTr, CampTr } from "./types";
import { SCHOOLS_TH } from "@/lib/th/schools";
import { SCHOOLS_ZH } from "@/lib/zh/schools";
import { ACTIVITIES_TH } from "@/lib/th/activities";
import { ACTIVITIES_ZH } from "@/lib/zh/activities";
import { CAMPS_TH } from "@/lib/th/camps";
import { CAMPS_ZH } from "@/lib/zh/camps";

export type { Lang, TrLang };

/**
 * Thai (/th) and Simplified Chinese (/zh) versions of the site.
 *
 * ONE SWITCH per language controls whether it is public. While a flag is false:
 * - its pages send robots noindex (follow stays on),
 * - its URLs are left out of sitemap.xml and no hreflang points at them,
 * - no header link offers that language.
 * The pages still work if you type the URL, so a reviewer can check them.
 * Flip a flag to true once a native reader has checked that language, then
 * re-submit the sitemap in Search Console.
 */
export const TH_LAUNCHED = true;
export const ZH_LAUNCHED = true;

export function launched(lang: TrLang): boolean {
  return lang === "th" ? TH_LAUNCHED : ZH_LAUNCHED;
}

export const HTML_LANG: Record<Lang, string> = { en: "en", th: "th", zh: "zh-Hans" };
const OG_LOCALE: Record<TrLang, string> = { th: "th_TH", zh: "zh_CN" };

/** "/schools/foo" -> "/th/schools/foo"; "/" -> "/th". English paths pass through. */
export function localPath(lang: Lang, enPath: string): string {
  if (lang === "en") return enPath;
  return enPath === "/" ? `/${lang}` : `/${lang}${enPath}`;
}

/** "/th/schools/foo" -> { lang: "th", enPath: "/schools/foo" } */
export function splitPath(pathname: string): { lang: Lang; enPath: string } {
  const m = pathname.match(/^\/(th|zh)(\/.*)?$/);
  if (!m) return { lang: "en", enPath: pathname || "/" };
  return { lang: m[1] as TrLang, enPath: m[2] || "/" };
}

// ------------------------------------------------------------ translations

export const SCHOOLS_TR: Record<TrLang, Record<string, SchoolTr>> = { th: SCHOOLS_TH, zh: SCHOOLS_ZH };
export const ACTIVITIES_TR: Record<TrLang, Record<string, ActivityTr>> = { th: ACTIVITIES_TH, zh: ACTIVITIES_ZH };
export const CAMPS_TR: Record<TrLang, Record<string, CampTr>> = { th: CAMPS_TH, zh: CAMPS_ZH };

/**
 * English paths that have a twin in `lang`. Drives the sitemap's hreflang
 * pairs and the language switcher, so the two never disagree. The blog stays
 * English only, like on BKK Families.
 */
export function twinPaths(lang: TrLang): string[] {
  return [
    "/",
    "/schools",
    "/activities",
    "/camps",
    "/contact",
    ...Object.keys(SCHOOLS_TR[lang]).map((s) => `/schools/${s}`),
    ...Object.keys(ACTIVITIES_TR[lang]).map((s) => `/activities/${s}`),
    ...Object.keys(CAMPS_TR[lang]).map((s) => `/camps/${s}`),
  ];
}

/** Twins of every launched language, for the header switcher. */
export function launchedTwins(): Partial<Record<TrLang, string[]>> {
  const out: Partial<Record<TrLang, string[]>> = {};
  if (TH_LAUNCHED) out.th = twinPaths("th");
  if (ZH_LAUNCHED) out.zh = twinPaths("zh");
  return out;
}

/** hreflang map for a page, listing only launched languages that have a twin. */
export function hreflangLanguages(enPath: string): Record<string, string> {
  const abs = (p: string) => (p === "/" ? SITE : `${SITE}${p}`);
  const out: Record<string, string> = { en: abs(enPath) };
  if (TH_LAUNCHED && twinPaths("th").includes(enPath)) out.th = abs(localPath("th", enPath));
  if (ZH_LAUNCHED && twinPaths("zh").includes(enPath)) out["zh-Hans"] = abs(localPath("zh", enPath));
  out["x-default"] = abs(enPath);
  return out;
}

/**
 * Metadata for a Thai or Chinese page. The canonical is the page's own URL,
 * never the English one, or Google drops the translated page. The share card
 * is the English section card, which carries no text needing translation.
 */
export function trMetadata(
  lang: TrLang,
  {
    title,
    description,
    enPath,
    type = "website",
    image,
    absoluteTitle = false,
  }: {
    title: string;
    description: string;
    enPath: string;
    type?: "website" | "article";
    image?: string;
    absoluteTitle?: boolean;
  },
): Metadata {
  const url = `${SITE}${localPath(lang, enPath)}`;
  const live = launched(lang);
  return {
    title: absoluteTitle ? { absolute: title } : title,
    description,
    alternates: {
      canonical: url,
      ...(live ? { languages: hreflangLanguages(enPath) } : {}),
    },
    robots: live ? { index: true, follow: true } : { index: false, follow: true },
    openGraph: {
      title,
      description,
      url,
      siteName: SITE_NAME,
      locale: OG_LOCALE[lang],
      type,
      images: [{ url: image ?? shareImage(enPath), width: 1200, height: 630, alt: title }],
    },
  };
}

/** Trim a description to a search-snippet length at a word or sentence boundary. */
export function snippet(text: string, max = 150): string {
  if (text.length <= max) return text;
  const cut = text.slice(0, max);
  const stop = Math.max(cut.lastIndexOf("。"), cut.lastIndexOf("，"), cut.lastIndexOf(" "));
  return (stop > max * 0.6 ? cut.slice(0, stop) : cut) + "...";
}
