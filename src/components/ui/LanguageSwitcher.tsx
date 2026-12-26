"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

type Lang = "en" | "th" | "zh";

const NAMES: Record<Lang, string> = { en: "EN", th: "ไทย", zh: "中文" };
const FULL: Record<Lang, string> = { en: "English", th: "ภาษาไทย", zh: "简体中文" };
const HREFLANG: Record<Lang, string> = { en: "en", th: "th", zh: "zh-Hans" };

/**
 * EN | ไทย | 中文 links in the header. Each goes to the same page in the other
 * language when it exists (the `twins` lists come from the server, see
 * twinPaths in lib/i18n), otherwise to that language's homepage. A language
 * that is not launched is simply absent from `twins`, so no link shows.
 */
export default function LanguageSwitcher({
  lang,
  twins,
}: {
  lang: Lang;
  twins?: Partial<Record<"th" | "zh", string[]>>;
}) {
  const pathname = usePathname() || "/";
  const m = pathname.match(/^\/(th|zh)(\/.*)?$/);
  const enPath = m ? m[2] || "/" : pathname;

  const available: Lang[] = ["en", ...((["th", "zh"] as const).filter((l) => twins?.[l]))];
  if (available.length < 2) return null;

  const hrefFor = (l: Lang): string => {
    if (l === "en") return enPath;
    const has = twins?.[l as "th" | "zh"]?.includes(enPath);
    const p = has ? enPath : "/";
    return p === "/" ? `/${l}` : `/${l}${p}`;
  };

  return (
    <nav aria-label="Language" className="flex items-center gap-0.5 whitespace-nowrap text-xs font-bold sm:gap-1 sm:text-sm">
      {available.map((l, i) => (
        <span key={l} className="flex items-center gap-0.5 sm:gap-1">
          {i > 0 && <span aria-hidden="true" className="text-neutral-300">|</span>}
          {l === lang ? (
            <span aria-current="true" className="rounded px-1 py-1 text-purple-dark underline decoration-2 underline-offset-4">
              {NAMES[l]}
            </span>
          ) : (
            <Link
              href={hrefFor(l)}
              hrefLang={HREFLANG[l]}
              lang={HREFLANG[l]}
              title={FULL[l]}
              className="rounded px-1 py-1 text-neutral-500 transition hover:bg-sand hover:text-purple-dark"
            >
              {NAMES[l]}
            </Link>
          )}
        </span>
      ))}
    </nav>
  );
}
