"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import {
  ACTIVITIES,
  DAY_OUT_CATEGORIES,
  CLASS_CATEGORIES,
  ZONES,
  ageLabel,
  ageMatches,
  priceLabel,
  budgetBand,
  type ActivityType,
  type Budget,
  type Category,
  type Zone,
} from "@/lib/activities";
import {
  ACTIVITY_BUDGET_TR,
  CATEGORY_TR,
  ZONE_TR,
  activityAgeTr,
  activityPriceTr,
} from "@/lib/i18n/labels";

type DirLang = "en" | "th" | "zh";

/** Per-slug translated text the cards need, passed in by the Thai or Chinese page. */
export type ActivityCardText = Record<string, { description: string; district?: string }>;

const UI: Record<"th" | "zh", {
  tabs: [string, string, string]; tablist: string; search: string; placeholder: string; kind: string; anything: string;
  age: string; any: string; area: string; allAreas: string; price: string; indoors: string; hideClosed: string;
  showing: (n: number, t: number) => string; clear: string; closed: string; indoorTag: string;
  ages: (a: string) => string; noAge: string; noPrice: string; none: string;
}> = {
  th: {
    tabs: ["ทั้งหมด", "ที่เที่ยววันหยุด", "คลาสประจำสัปดาห์"], tablist: "ประเภทกิจกรรม",
    search: "ค้นหา", placeholder: "เช่น แทรมโพลีน สวนสัตว์ มวยไทย หางดง...", kind: "ประเภท", anything: "ทุกประเภท",
    age: "อายุของลูก", any: "ทุกอายุ", area: "พื้นที่", allAreas: "ทุกพื้นที่", price: "ราคา",
    indoors: "เฉพาะในร่ม สำหรับวันฝนตก ร้อน หรือหมอกควัน", hideClosed: "ซ่อนสถานที่ที่ปิดอยู่ตอนนี้",
    showing: (n, t) => `แสดง ${n} จาก ${t}`, clear: "ล้างตัวกรอง", closed: "ปิดอยู่ตอนนี้", indoorTag: "ในร่ม",
    ages: (a) => `อายุ ${a}`, noAge: "ไม่ประกาศช่วงอายุ", noPrice: "ไม่ประกาศราคา",
    none: "ไม่พบรายการที่ตรงกับตัวกรอง ลองล้างตัวกรองบางรายการ",
  },
  zh: {
    tabs: ["全部", "出游去处", "每周课程"], tablist: "活动类型",
    search: "搜索", placeholder: "例如：蹦床、动物园、泰拳、杭东...", kind: "类别", anything: "不限",
    age: "孩子年龄", any: "不限", area: "区域", allAreas: "所有区域", price: "价格",
    indoors: "仅显示室内，适合雨天、炎热或雾霾天", hideClosed: "隐藏目前关闭的地点",
    showing: (n, t) => `显示 ${t} 项中的 ${n} 项`, clear: "清除筛选", closed: "目前关闭", indoorTag: "室内",
    ages: (a) => `适合 ${a}`, noAge: "年龄范围未公布", noPrice: "价格未公布",
    none: "没有符合筛选条件的结果，请清除部分筛选条件。",
  },
};

type TypeFilter = "All" | ActivityType;

const TYPE_TABS: { id: TypeFilter; label: string }[] = [
  { id: "All", label: "Everything" },
  { id: "Day out", label: "Days out" },
  { id: "Weekly class", label: "Weekly classes" },
];

export default function ActivitiesDirectory({
  lang = "en",
  text,
}: {
  lang?: DirLang;
  /** Translated description and district per slug (Thai and Chinese pages only). */
  text?: ActivityCardText;
}) {
  const u = lang === "en" ? null : UI[lang];
  const L = lang === "en" ? null : lang;
  const base = lang === "en" ? "" : `/${lang}`;
  const tabLabel = (i: number, en: string) => (u ? u.tabs[i] : en);
  const [type, setType] = useState<TypeFilter>("All");
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<"All" | Category>("All");
  const [age, setAge] = useState("");
  const [zone, setZone] = useState<"All" | Zone>("All");
  const [budget, setBudget] = useState<"All" | Budget>("All");
  const [indoorOnly, setIndoorOnly] = useState(false);
  const [hideClosed, setHideClosed] = useState(false);

  const categories =
    type === "Day out"
      ? DAY_OUT_CATEGORIES
      : type === "Weekly class"
        ? CLASS_CATEGORIES
        : [...DAY_OUT_CATEGORIES, ...CLASS_CATEGORIES];

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    const ageNum = age === "" ? null : Number(age);
    return ACTIVITIES.filter((a) => {
      if (type !== "All" && a.type !== type) return false;
      if (category !== "All" && a.category !== category) return false;
      if (zone !== "All" && a.zone !== zone) return false;
      if (indoorOnly && a.setting !== "Indoor") return false;
      if (hideClosed && a.closedNote) return false;
      if (budget !== "All" && budgetBand(a) !== budget) return false;
      if (ageNum !== null && Number.isFinite(ageNum) && !ageMatches(ageNum, a)) return false;
      if (q) {
        const haystack = [
          a.name,
          a.category,
          a.venue ?? "",
          a.address ?? "",
          a.district,
          a.zone,
          a.description,
          ...(a.branches ?? []),
          text?.[a.slug]?.description ?? "",
          text?.[a.slug]?.district ?? "",
          L ? CATEGORY_TR[L][a.category] : "",
          L ? ZONE_TR[L][a.zone] : "",
        ]
          .join(" ")
          .toLowerCase();
        if (!haystack.includes(q)) return false;
      }
      return true;
    }).sort((a, b) => {
      // Closed places sink to the bottom, then confirmed first, then A to Z.
      if (!!a.closedNote !== !!b.closedNote) return a.closedNote ? 1 : -1;
      if (a.status !== b.status) return a.status === "confirmed" ? -1 : 1;
      return a.name.localeCompare(b.name);
    });
  }, [type, query, category, age, zone, budget, indoorOnly, hideClosed, text, L]);

  const filtersActive =
    type !== "All" ||
    query !== "" ||
    category !== "All" ||
    age !== "" ||
    zone !== "All" ||
    budget !== "All" ||
    indoorOnly ||
    hideClosed;

  const reset = () => {
    setType("All");
    setQuery("");
    setCategory("All");
    setAge("");
    setZone("All");
    setBudget("All");
    setIndoorOnly(false);
    setHideClosed(false);
  };

  const inputClass =
    "w-full rounded-md border border-neutral-300 px-3 py-2 text-sm focus:border-orange focus:outline-none";
  const labelClass =
    "mb-1 block text-xs font-bold uppercase tracking-wide text-neutral-500";

  return (
    <div>
      <div className="mb-5 flex flex-wrap gap-2" role="tablist" aria-label={u ? u.tablist : "Type of activity"}>
        {TYPE_TABS.map((t, i) => (
          <button
            key={t.id}
            type="button"
            role="tab"
            aria-selected={type === t.id}
            onClick={() => {
              setType(t.id);
              setCategory("All");
            }}
            className={`rounded-full px-5 py-2 text-sm font-semibold transition ${
              type === t.id
                ? "bg-purple text-white"
                : "border border-neutral-300 bg-white text-neutral-600 hover:border-purple hover:text-purple"
            }`}
          >
            {tabLabel(i, t.label)}
          </button>
        ))}
      </div>

      <div className="mb-4 grid gap-3 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-6">
        <div className="sm:col-span-2">
          <label className={labelClass} htmlFor="ac-search">{u ? u.search : "Search"}</label>
          <input
            id="ac-search"
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={u ? u.placeholder : "Try trampoline, zoo, Muay Thai, Hang Dong..."}
            className={inputClass}
          />
        </div>
        <div>
          <label className={labelClass} htmlFor="ac-cat">{u ? u.kind : "Kind"}</label>
          <select
            id="ac-cat"
            value={category}
            onChange={(e) => setCategory(e.target.value as "All" | Category)}
            className={inputClass}
          >
            <option value="All">{u ? u.anything : "Anything"}</option>
            {categories.map((c) => (
              <option key={c} value={c}>{L ? CATEGORY_TR[L][c] : c}</option>
            ))}
          </select>
        </div>
        <div>
          <label className={labelClass} htmlFor="ac-age">{u ? u.age : <>Child&rsquo;s age</>}</label>
          <input
            id="ac-age"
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
          <label className={labelClass} htmlFor="ac-zone">{u ? u.area : "Area"}</label>
          <select
            id="ac-zone"
            value={zone}
            onChange={(e) => setZone(e.target.value as "All" | Zone)}
            className={inputClass}
          >
            <option value="All">{u ? u.allAreas : "All areas"}</option>
            {ZONES.map((z) => (
              <option key={z} value={z}>{L ? ZONE_TR[L][z] : z}</option>
            ))}
          </select>
        </div>
        <div>
          <label className={labelClass} htmlFor="ac-budget">{u ? u.price : "Price"}</label>
          <select
            id="ac-budget"
            value={budget}
            onChange={(e) => setBudget(e.target.value as "All" | Budget)}
            className={inputClass}
          >
            <option value="All">{u ? u.any : "Any"}</option>
            <option value="free">{L ? ACTIVITY_BUDGET_TR[L].free : "Free"}</option>
            <option value="under500">{L ? ACTIVITY_BUDGET_TR[L].under500 : "Under ฿500"}</option>
            <option value="500to1000">{L ? ACTIVITY_BUDGET_TR[L]["500to1000"] : "฿500 to ฿1,000"}</option>
            <option value="over1000">{L ? ACTIVITY_BUDGET_TR[L].over1000 : "Over ฿1,000, or by term"}</option>
            <option value="unknown">{L ? ACTIVITY_BUDGET_TR[L].unknown : "Price not published"}</option>
          </select>
        </div>
      </div>

      <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap gap-4 text-sm text-neutral-600">
          <label className="flex cursor-pointer items-center gap-2">
            <input
              type="checkbox"
              checked={indoorOnly}
              onChange={(e) => setIndoorOnly(e.target.checked)}
              className="h-4 w-4 accent-purple"
            />
            {u ? u.indoors : "Indoors only, for rain, heat or smoke"}
          </label>
          <label className="flex cursor-pointer items-center gap-2">
            <input
              type="checkbox"
              checked={hideClosed}
              onChange={(e) => setHideClosed(e.target.checked)}
              className="h-4 w-4 accent-purple"
            />
            {u ? u.hideClosed : "Hide places closed right now"}
          </label>
        </div>
        <div className="flex items-center gap-3">
          <p className="text-sm text-neutral-500">
            {u ? u.showing(filtered.length, ACTIVITIES.length) : `Showing ${filtered.length} of ${ACTIVITIES.length}`}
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
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {filtered.map((a) => {
          const ages = L ? activityAgeTr(L, a.minAge, a.maxAge) : ageLabel(a.minAge, a.maxAge);
          const cost = L ? activityPriceTr(L, a.price) : priceLabel(a.price);
          return (
            <Link
              key={a.slug}
              href={`${base}/activities/${a.slug}`}
              className={`flex flex-col rounded-xl border border-black/5 bg-white p-5 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md ${
                a.closedNote ? "opacity-70" : ""
              }`}
            >
              <div className="flex flex-wrap items-start justify-between gap-2">
                <span className="rounded-full bg-purple-50 px-2 py-0.5 text-xs font-medium text-purple">
                  {L ? CATEGORY_TR[L][a.category] : a.category}
                </span>
                {a.closedNote ? (
                  <span className="rounded-full bg-orange/10 px-2 py-0.5 text-xs font-semibold text-orange">
                    {u ? u.closed : "Closed right now"}
                  </span>
                ) : a.setting === "Indoor" ? (
                  <span className="rounded-full bg-teal-50 px-2 py-0.5 text-xs font-semibold text-teal">
                    {u ? u.indoorTag : "Indoors"}
                  </span>
                ) : null}
              </div>
              <h3 className="mt-3 font-heading text-base font-bold text-purple-dark">
                {a.name}
              </h3>
              <p className="mt-0.5 text-xs text-neutral-500">
                {text?.[a.slug]?.district ?? a.district} &middot; {L ? ZONE_TR[L][a.zone] : a.zone}
              </p>
              <p className="mt-3 line-clamp-3 text-sm leading-relaxed text-neutral-600">
                {text?.[a.slug]?.description ?? a.description}
              </p>
              <div className="mt-auto pt-3">
                <p className="text-xs text-neutral-500">
                  {u ? (ages ? u.ages(ages) : u.noAge) : ages ? `Ages ${ages.toLowerCase()}` : "Age range not published"}
                </p>
                <p className="text-sm font-semibold text-neutral-700">
                  {cost ?? (
                    <span className="font-normal text-neutral-400">{u ? u.noPrice : "Price not published"}</span>
                  )}
                </p>
              </div>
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
