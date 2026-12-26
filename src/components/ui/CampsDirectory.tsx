"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import {
  ALL_SESSIONS,
  ALL_CATEGORIES,
  ALL_AREAS,
  type CampCategory,
  type CampFormat,
} from "@/lib/camps";
import { BREAK_WINDOWS, type BreakWindowId } from "@/lib/schoolBreaks";
import { isFeaturedNow } from "@/lib/featured";
import {
  CAMP_AREA_TR,
  CAMP_CATEGORY_TR,
  CAMP_FORMAT_TR,
  WINDOW_TR,
  campAgesTr,
  campPriceTr,
  shortRangeTr,
} from "@/lib/i18n/labels";

type DirLang = "en" | "th" | "zh";

/** Translated session text, keyed by session id, passed in by the Thai or Chinese page. */
export type CampCardText = Record<string, { programme: string; previousRun?: string; venue?: string; note?: string }>;

const UI: Record<"th" | "zh", {
  search: string; placeholder: string; when: string; anyBreak: string; age: string; any: string; activity: string;
  anything: string; area: string; allAreas: string; format: string; showing: (n: number, t: number) => string;
  featuredNote: string; clear: string; thinTitle: string; thinBody: string; featured: string; noDates: string;
  lastRan: (p: string) => string; notYet: string; noAge: string; noPrice: string; none: string;
}> = {
  th: {
    search: "ค้นหา", placeholder: "เช่น ว่ายน้ำ ธรรมชาติ ฟุตบอล แม่ริม...", when: "ช่วงไหน", anyBreak: "ทุกช่วงปิดเทอม",
    age: "อายุของลูก", any: "ทุกอายุ", activity: "กิจกรรม", anything: "ทุกประเภท", area: "พื้นที่", allAreas: "ทุกพื้นที่",
    format: "รูปแบบ", showing: (n, t) => `แสดง ${n} จาก ${t} สัปดาห์แคมป์`,
    featuredNote: "แคมป์แนะนำเป็นพื้นที่โฆษณาที่ได้รับค่าตอบแทนและแสดงเป็นอันดับแรก การจ่ายเงินไม่เปลี่ยนสิ่งที่เราเขียนถึงแคมป์",
    clear: "ล้างตัวกรอง", thinTitle: "ผลลัพธ์น้อยเป็นเรื่องปกติเมื่อยังเหลือเวลาอีกนาน",
    thinBody: "แคมป์หลายแห่งในเชียงใหม่ไม่ประกาศวันจนกระทั่งไม่กี่สัปดาห์ก่อนปิดเทอม และโครงการภาคฤดูร้อนมักรอจนถึงเดือนกุมภาพันธ์หรือมีนาคม หากช่วงปิดเทอมที่คุณดูยังอีกหลายเดือน ลองกลับมาดูใหม่เมื่อใกล้ถึงเวลา หรือดูแคมป์ที่ระบุว่ายังไม่ประกาศรอบใหม่ เพราะแคมป์เหล่านี้จัดเกือบทุกปีและน่าติดตาม",
    featured: "แนะนำ", noDates: "ยังไม่ประกาศวัน", lastRan: (p) => `จัดครั้งล่าสุด ${p} ยังไม่ประกาศรอบใหม่`,
    notYet: "ยังไม่ประกาศรอบของปีนี้", noAge: "ไม่ประกาศช่วงอายุ", noPrice: "ไม่ประกาศราคา",
    none: "ไม่พบรายการที่ตรงกับตัวกรอง ลองล้างตัวกรองบางรายการ",
  },
  zh: {
    search: "搜索", placeholder: "例如：游泳、自然、足球、湄林...", when: "时间", anyBreak: "任何假期",
    age: "孩子年龄", any: "不限", activity: "活动", anything: "不限", area: "区域", allAreas: "所有区域",
    format: "形式", showing: (n, t) => `显示 ${t} 个营期中的 ${n} 个`,
    featuredNote: "推荐营地为付费推广，排在最前面。付费从不改变我们对营地的介绍。",
    clear: "清除筛选", thinTitle: "距离假期还早时，结果少是正常的。",
    thinBody: "清迈很多假期营要到假期前几周才公布日期，暑期项目通常要等到2月或3月。如果你查看的假期还有几个月，可以临近时再来看看，或者留意标为尚未重新公布的营地，它们大多每年都办，值得关注。",
    featured: "推荐", noDates: "日期未公布", lastRan: (p) => `上次举办：${p}。尚未重新公布。`,
    notYet: "今年尚未重新公布。", noAge: "年龄范围未公布", noPrice: "价格未公布",
    none: "没有符合筛选条件的结果，请清除部分筛选条件。",
  },
};

/** A camp week is featured when its operator has paid for that season. */
function sessionFeatured(
  s: (typeof ALL_SESSIONS)[number],
  today: string,
): boolean {
  const f = s.camp.featured;
  return isFeaturedNow(f, today) && (!f?.windows || f.windows.includes(s.window));
}

const MONTHS = [
  "Jan", "Feb", "Mar", "Apr", "May", "Jun",
  "Jul", "Aug", "Sep", "Oct", "Nov", "Dec",
];

function range(start?: string, end?: string): string | null {
  if (!start || !end) return null;
  const [, sm, sd] = start.split("-").map(Number);
  const [, em, ed] = end.split("-").map(Number);
  if (sm === em) return `${sd} to ${ed} ${MONTHS[em - 1]}`;
  return `${sd} ${MONTHS[sm - 1]} to ${ed} ${MONTHS[em - 1]}`;
}

function price(from?: number, to?: number, unit?: string): string | null {
  if (!from) return null;
  const label = to && to !== from
    ? `฿${from.toLocaleString()} to ฿${to.toLocaleString()}`
    : `฿${from.toLocaleString()}`;
  const suffix =
    unit === "per-week" ? " a week"
    : unit === "per-day" ? " a day"
    : "";
  return label + suffix;
}

const CATEGORY_LABEL: Record<CampCategory, string> = {
  academic: "Academic",
  "art-and-design": "Art and design",
  cookery: "Cookery",
  "language-learning": "Language learning",
  "music-and-drama": "Music and drama",
  "nature-and-outdoors": "Nature and outdoors",
  "sport-and-fitness": "Sport and fitness",
  stem: "STEM",
  swimming: "Swimming",
  "multi-activity": "Multi-activity",
};

const FORMAT_LABEL: Record<CampFormat, string> = {
  day: "Day camp",
  "half-day": "Half day",
  residential: "Residential",
};

/**
 * `today` (YYYY-MM-DD, Bangkok) comes from the server page, which is
 * regenerated hourly, so featured placements switch on and off by date.
 */
export default function CampsDirectory({
  today,
  lang = "en",
  text,
}: {
  today: string;
  lang?: DirLang;
  /** Translated programme names etc. per session id (Thai and Chinese pages only). */
  text?: CampCardText;
}) {
  const u = lang === "en" ? null : UI[lang];
  const L = lang === "en" ? null : lang;
  const base = lang === "en" ? "" : `/${lang}`;
  const catLabel = (c: CampCategory) => (L ? CAMP_CATEGORY_TR[L][c] : CATEGORY_LABEL[c]);
  const fmtLabel = (f: CampFormat) => (L ? CAMP_FORMAT_TR[L][f] : FORMAT_LABEL[f]);
  const areaLabel = (a: string) => (L ? CAMP_AREA_TR[L][a] ?? a : a);
  const [query, setQuery] = useState("");
  const [window, setWindow] = useState<"All" | BreakWindowId>("All");
  const [category, setCategory] = useState<"All" | CampCategory>("All");
  const [area, setArea] = useState("All");
  const [format, setFormat] = useState<"All" | CampFormat>("All");
  const [age, setAge] = useState("");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    const ageNum = age === "" ? null : Number(age);
    return ALL_SESSIONS.filter((s) => {
      const haystack = [
        s.camp.name,
        s.programme,
        s.camp.area,
        s.venue ?? "",
        s.note ?? "",
        ...s.categories,
        text?.[s.id]?.programme ?? "",
        text?.[s.id]?.note ?? "",
        L ? areaLabel(s.camp.area) : "",
        ...(L ? s.categories.map((c) => CAMP_CATEGORY_TR[L][c]) : []),
      ]
        .join(" ")
        .toLowerCase();
      const matchesQuery = q === "" || haystack.includes(q);
      const matchesWindow = window === "All" || s.window === window;
      const matchesCategory =
        category === "All" || s.categories.includes(category);
      const matchesArea = area === "All" || s.camp.area === area;
      const matchesFormat = format === "All" || s.format === format;
      // A session whose operator publishes no age range always passes the
      // age filter. Excluding it would hide a real camp for a gap that is
      // the operator's, not the parent's.
      const matchesAge =
        ageNum === null ||
        s.minAge === undefined ||
        s.maxAge === undefined ||
        (Number.isFinite(ageNum) && ageNum >= s.minAge && ageNum <= s.maxAge);
      return (
        matchesQuery &&
        matchesWindow &&
        matchesCategory &&
        matchesArea &&
        matchesFormat &&
        matchesAge
      );
    }).sort((a, b) => {
      // Paid featured camps first, then confirmed dates, then by start
      // date, then by name.
      const fa = sessionFeatured(a, today) ? 0 : 1;
      const fb = sessionFeatured(b, today) ? 0 : 1;
      if (fa !== fb) return fa - fb;
      if (a.dateStatus !== b.dateStatus) {
        if (a.dateStatus === "confirmed") return -1;
        if (b.dateStatus === "confirmed") return 1;
      }
      if (a.startDate && b.startDate) {
        return a.startDate.localeCompare(b.startDate);
      }
      if (a.startDate) return -1;
      if (b.startDate) return 1;
      return a.camp.name.localeCompare(b.camp.name);
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [query, window, category, area, format, age, today, text, L]);

  const anyFeatured = filtered.some((s) => sessionFeatured(s, today));

  const filtersActive =
    query !== "" ||
    window !== "All" ||
    category !== "All" ||
    area !== "All" ||
    format !== "All" ||
    age !== "";

  const reset = () => {
    setQuery("");
    setWindow("All");
    setCategory("All");
    setArea("All");
    setFormat("All");
    setAge("");
  };

  const inputClass =
    "w-full rounded-md border border-neutral-300 px-3 py-2 text-sm focus:border-orange focus:outline-none";
  const labelClass =
    "mb-1 block text-xs font-bold uppercase tracking-wide text-neutral-500";

  return (
    <div>
      <div className="mb-6 grid gap-3 md:grid-cols-4 lg:grid-cols-7">
        <div className="lg:col-span-2">
          <label className={labelClass}>{u ? u.search : "Search"}</label>
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={u ? u.placeholder : "Try swimming, nature, football, Mae Rim..."}
            className={inputClass}
          />
        </div>
        <div>
          <label className={labelClass}>{u ? u.when : "When"}</label>
          <select
            value={window}
            onChange={(e) => setWindow(e.target.value as "All" | BreakWindowId)}
            className={inputClass}
          >
            <option value="All">{u ? u.anyBreak : "Any break"}</option>
            {BREAK_WINDOWS.map((w) => (
              <option key={w.id} value={w.id}>
                {L ? WINDOW_TR[L][w.id].short : w.shortLabel}
              </option>
            ))}
          </select>
        </div>
        <div>
          <label className={labelClass}>{u ? u.age : <>Child&rsquo;s age</>}</label>
          <input
            type="number"
            min={0}
            max={18}
            value={age}
            onChange={(e) => setAge(e.target.value)}
            placeholder={u ? u.any : "Any"}
            className={inputClass}
          />
        </div>
        <div>
          <label className={labelClass}>{u ? u.activity : "Activity"}</label>
          <select
            value={category}
            onChange={(e) =>
              setCategory(e.target.value as "All" | CampCategory)
            }
            className={inputClass}
          >
            <option value="All">{u ? u.anything : "Anything"}</option>
            {ALL_CATEGORIES.map((c) => (
              <option key={c} value={c}>
                {catLabel(c)}
              </option>
            ))}
          </select>
        </div>
        <div>
          <label className={labelClass}>{u ? u.area : "Area"}</label>
          <select
            value={area}
            onChange={(e) => setArea(e.target.value)}
            className={inputClass}
          >
            <option value="All">{u ? u.allAreas : "All areas"}</option>
            {ALL_AREAS.map((a) => (
              <option key={a} value={a}>{areaLabel(a)}</option>
            ))}
          </select>
        </div>
        <div>
          <label className={labelClass}>{u ? u.format : "Format"}</label>
          <select
            value={format}
            onChange={(e) => setFormat(e.target.value as "All" | CampFormat)}
            className={inputClass}
          >
            <option value="All">{u ? u.any : "Any"}</option>
            <option value="day">{fmtLabel("day")}</option>
            <option value="half-day">{fmtLabel("half-day")}</option>
            <option value="residential">{fmtLabel("residential")}</option>
          </select>
        </div>
      </div>

      <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
        <p className="text-sm text-neutral-500">
          {u ? u.showing(filtered.length, ALL_SESSIONS.length) : `Showing ${filtered.length} of ${ALL_SESSIONS.length} camp weeks`}
          {anyFeatured && (
            <span className="mt-1 block text-xs">
              {u ? u.featuredNote : "Featured camps are paid placements and appear first. Paying never changes what we write about a camp."}
            </span>
          )}
        </p>
        <button
          type="button"
          onClick={reset}
          disabled={!filtersActive}
          className="rounded-md border border-neutral-300 px-3 py-2 text-sm font-semibold text-neutral-600 transition hover:border-orange hover:text-orange disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:border-neutral-300 disabled:hover:text-neutral-600"
        >
          {u ? u.clear : "Clear filters"}
        </button>
      </div>

      {window !== "All" && filtered.length < 6 && (
        <div className="mb-4 rounded-xl border border-black/5 bg-orange-50 p-4 text-sm leading-relaxed text-neutral-700">
          <strong className="font-semibold">{u ? u.thinTitle : "Thin results are normal this far out."}</strong>{" "}
          {u
            ? u.thinBody
            : "Many Chiang Mai camps do not publish dates until a few weeks before a break, and summer programmes often wait until February or March. If the break you are looking at is months away, come back closer to the time, or check the camps marked as not yet re-announced, since those run most years and are the ones worth watching."}
        </div>
      )}

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {filtered.map((s) => {
          const dates = L ? shortRangeTr(L, s.startDate, s.endDate) : range(s.startDate, s.endDate);
          const cost = L ? campPriceTr(L, s) : price(s.priceFrom, s.priceTo, s.priceUnit);
          const tr = text?.[s.id];
          const past = s.dateStatus !== "confirmed";
          const featured = sessionFeatured(s, today);
          return (
            <Link
              key={s.id}
              href={`${base}/camps/${s.camp.slug}`}
              className={`block rounded-xl border bg-white p-5 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md ${
                featured ? "border-orange ring-2 ring-orange/40" : "border-black/5"
              } ${past && !featured ? "opacity-75" : ""}`}
            >
              {featured && (
                <span className="mb-2 inline-block rounded-full bg-orange px-2.5 py-0.5 text-xs font-bold uppercase tracking-wide text-purple-dark">
                  {u ? u.featured : "Featured"}
                </span>
              )}
              <h3 className="font-heading text-base font-bold text-purple-dark">
                {tr?.programme ?? s.programme}
              </h3>
              <p className="mt-0.5 text-sm text-neutral-600">{s.camp.name}</p>

              <p className="mt-3 text-sm font-semibold text-teal">
                {dates ?? (u ? u.noDates : "Dates not announced")}
              </p>
              {past && (
                <p className="mt-0.5 text-xs text-neutral-500">
                  {u
                    ? s.previousRun
                      ? u.lastRan(tr?.previousRun ?? s.previousRun)
                      : u.notYet
                    : s.previousRun
                      ? `Last ran ${s.previousRun}. Not yet re-announced.`
                      : "Not yet re-announced for this year."}
                </p>
              )}

              <div className="mt-3 flex flex-wrap gap-1.5">
                {s.categories.slice(0, 2).map((c) => (
                  <span
                    key={c}
                    className="rounded-full bg-teal-50 px-2 py-0.5 text-xs font-medium text-teal"
                  >
                    {catLabel(c)}
                  </span>
                ))}
                {s.format !== "day" && (
                  <span className="rounded-full bg-purple-50 px-2 py-0.5 text-xs font-medium text-purple">
                    {fmtLabel(s.format)}
                  </span>
                )}
              </div>

              <p className="mt-3 text-xs text-neutral-500">
                {L
                  ? campAgesTr(L, s.minAge, s.maxAge) ?? u!.noAge
                  : s.minAge !== undefined && s.maxAge !== undefined
                    ? `Ages ${s.minAge} to ${s.maxAge}`
                    : "Age range not published"}{" "}
                &middot; {areaLabel(s.camp.area)}
              </p>
              <p className="mt-1 text-sm font-semibold text-neutral-700">
                {cost ?? (
                  <span className="font-normal text-neutral-400">
                    {u ? u.noPrice : "Price not published"}
                  </span>
                )}
              </p>
              {featured && s.camp.featured?.offer && (
                <p className="mt-3 rounded-lg bg-sand px-3 py-2 text-sm font-semibold text-purple-dark">
                  {s.camp.featured.offer}
                </p>
              )}
            </Link>
          );
        })}
        {filtered.length === 0 && (
          <p className="col-span-full py-10 text-center text-neutral-400">
            {u ? u.none : "Nothing matches those filters. Try clearing one of them."}
          </p>
        )}
      </div>
    </div>
  );
}
