import Link from "next/link";
import type { TrLang } from "@/lib/i18n";

const T = {
  th: { msg: "ไม่พบหน้านี้", back: "กลับไปหน้าแรก" },
  zh: { msg: "找不到此页面。", back: "返回首页" },
};

export default function NotFoundTr({ lang }: { lang: TrLang }) {
  return (
    <div className="flex flex-col items-center justify-center px-4 py-24 text-center">
      <h1 className="font-heading text-4xl font-bold text-purple-dark">404</h1>
      <p className="mt-3 text-lg text-neutral-700">{T[lang].msg}</p>
      <Link href={`/${lang}`} className="mt-6 rounded-full bg-purple px-6 py-2 text-sm font-semibold text-white">
        {T[lang].back}
      </Link>
    </div>
  );
}
