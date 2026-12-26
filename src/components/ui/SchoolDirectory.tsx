"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import SchoolAreaMap from "@/components/ui/SchoolAreaMap";
import {
  SCHOOLS,
  ALL_CURRICULA,
  AREAS,
  AREA_LABEL,
  type Area,
  type Budget,
  type School,
} from "@/lib/schools";
import { AREA_TR, BUDGET_TR, curriculumTr } from "@/lib/i18n/labels";

type DirLang = "en" | "th" | "zh";

const UI: Record<DirLang, {
  name: string; search: string; area: string; allAreas: string; curriculum: string; all: string;
  budget: string; allBudgets: string; under: string; over: string; unknown: string;
  hideMap: string; showMap: string; showing: (n: number, total: number) => string; none: string; alsoIn: string;
  cardUnder: string; cardOver: string; cardUnknown: string;
}> = {
  en: {
    name: "Name", search: "Search schools...", area: "Area", allAreas: "All areas", curriculum: "Curriculum", all: "All",
    budget: "Budget", allBudgets: "All Budgets", under: "400,000 THB or less / year", over: "400,000 THB or more / year", unknown: "Fees not published",
    hideMap: "Hide the map", showMap: "Not sure which area? View the map",
    showing: (n, t) => `Showing ${n} of ${t} schools`, none: "No schools match those filters. Try widening your search.", alsoIn: "Also in:",
    cardUnder: "Under 400,000 THB / year", cardOver: "Over 400,000 THB / year", cardUnknown: "Fees not published, confirm with school",
  },
  th: {
    name: "ชื่อ", search: "ค้นหาโรงเรียน...", area: "พื้นที่", allAreas: "ทุกพื้นที่", curriculum: "หลักสูตร", all: "ทั้งหมด",
    budget: "งบประมาณ", allBudgets: "ทุกงบประมาณ", under: BUDGET_TR.th.under400k.filter, over: BUDGET_TR.th.over400k.filter, unknown: BUDGET_TR.th.unknown.filter,
    hideMap: "ซ่อนแผนที่", showMap: "ไม่แน่ใจว่าอยู่พื้นที่ไหน? ดูแผนที่",
    showing: (n, t) => `แสดง ${n} จาก ${t} โรงเรียน`, none: "ไม่พบโรงเรียนที่ตรงกับตัวกรอง ลองขยายการค้นหา", alsoIn: "มีวิทยาเขตที่:",
    cardUnder: BUDGET_TR.th.under400k.card, cardOver: BUDGET_TR.th.over400k.card, cardUnknown: BUDGET_TR.th.unknown.card,
  },
  zh: {
    name: "名称", search: "搜索学校...", area: "区域", allAreas: "所有区域", curriculum: "课程", all: "全部",
    budget: "预算", allBudgets: "所有预算", under: BUDGET_TR.zh.under400k.filter, over: BUDGET_TR.zh.over400k.filter, unknown: BUDGET_TR.zh.unknown.filter,
    hideMap: "隐藏地图", showMap: "不确定在哪个区域？查看地图",
    showing: (n, t) => `显示 ${t} 所学校中的 ${n} 所`, none: "没有符合筛选条件的学校，请放宽搜索范围。", alsoIn: "其他校区：",
    cardUnder: BUDGET_TR.zh.under400k.card, cardOver: BUDGET_TR.zh.over400k.card, cardUnknown: BUDGET_TR.zh.unknown.card,
  },
};

export default function SchoolDirectory({ lang = "en" }: { lang?: DirLang }) {
  const u = UI[lang];
  const areaLabel = (id: Area) => (lang === "en" ? AREA_LABEL[id] : AREA_TR[lang][id].label);
  const areaCovers = (id: Area, covers: string) => (lang === "en" ? covers : AREA_TR[lang][id].covers);
  const [query, setQuery] = useState("");
  const [curriculum, setCurriculum] = useState("All");
  const [budget, setBudget] = useState<"All" | Budget>("All");
  const [area, setArea] = useState<"All" | Area>("All");
  const [showMap, setShowMap] = useState(false);

  // Main-campus counts per area, for the map labels.
  const counts = useMemo(() => {
    const c = Object.fromEntries(AREAS.map((a) => [a.id, 0])) as Record<Area, number>;
    for (const s of SCHOOLS) c[s.areas[0]]++;
    return c;
  }, []);

  const filtered = useMemo(() => {
    return SCHOOLS.filter((s) => {
      const matchesQuery = s.name.toLowerCase().includes(query.toLowerCase());
      const matchesCurriculum =
        curriculum === "All" || s.curricula.includes(curriculum);
      const matchesBudget = budget === "All" || s.budget === budget;
      const matchesArea = area === "All" || s.areas.includes(area);
      return matchesQuery && matchesCurriculum && matchesBudget && matchesArea;
    }).sort((a, b) => a.name.localeCompare(b.name));
  }, [query, curriculum, budget, area]);

  // Group by location, in the fixed AREAS order. With a location chosen, a
  // school belongs to that group even when it is not the school's main area.
  const groups = useMemo(() => {
    return AREAS.map((a) => ({
      ...a,
      schools: filtered.filter((s) =>
        area === "All" ? s.areas[0] === a.id : a.id === area
      ),
    })).filter((g) => g.schools.length > 0);
  }, [filtered, area]);

  return (
    <div>
      {/* Filters */}
      <div className="mb-8 grid gap-4 rounded-xl border border-black/5 bg-white p-5 shadow-sm md:grid-cols-2 lg:grid-cols-4">
        <div>
          <label className="mb-1 block text-xs font-bold uppercase tracking-wide text-neutral-500">
            {u.name}
          </label>
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={u.search}
            className="w-full rounded-md border border-neutral-300 px-3 py-2 text-sm focus:border-orange focus:outline-none"
          />
        </div>
        <div>
          <label className="mb-1 block text-xs font-bold uppercase tracking-wide text-neutral-500">
            {u.area}
          </label>
          <select
            value={area}
            onChange={(e) => setArea(e.target.value as "All" | Area)}
            className="w-full rounded-md border border-neutral-300 px-3 py-2 text-sm focus:border-orange focus:outline-none"
          >
            <option value="All">{u.allAreas}</option>
            {AREAS.map((a) => (
              <option key={a.id} value={a.id}>
                {areaLabel(a.id)}
              </option>
            ))}
          </select>
        </div>
        <div>
          <label className="mb-1 block text-xs font-bold uppercase tracking-wide text-neutral-500">
            {u.curriculum}
          </label>
          <select
            value={curriculum}
            onChange={(e) => setCurriculum(e.target.value)}
            className="w-full rounded-md border border-neutral-300 px-3 py-2 text-sm focus:border-orange focus:outline-none"
          >
            <option value="All">{u.all}</option>
            {ALL_CURRICULA.map((c) => (
              <option key={c} value={c}>{curriculumTr(lang, c)}</option>
            ))}
          </select>
        </div>
        <div>
          <label className="mb-1 block text-xs font-bold uppercase tracking-wide text-neutral-500">
            {u.budget}
          </label>
          <select
            value={budget}
            onChange={(e) => setBudget(e.target.value as "All" | Budget)}
            className="w-full rounded-md border border-neutral-300 px-3 py-2 text-sm focus:border-orange focus:outline-none"
          >
            <option value="All">{u.allBudgets}</option>
            <option value="under400k">{u.under}</option>
            <option value="over400k">{u.over}</option>
            <option value="unknown">{u.unknown}</option>
          </select>
        </div>
      </div>

      {/* Map, hidden until asked for */}
      <div className="mb-8">
        <button
          type="button"
          onClick={() => setShowMap((v) => !v)}
          aria-expanded={showMap}
          className="inline-flex items-center gap-2 rounded-full border border-purple/20 bg-purple-50 px-4 py-2 text-sm font-semibold text-purple-dark transition hover:bg-purple hover:text-white"
        >
          <span aria-hidden="true">🗺️</span>
          {showMap ? u.hideMap : u.showMap}
        </button>
        {showMap && (
          <div className="mt-4 rounded-xl border border-black/5 bg-white p-5 shadow-sm">
            <SchoolAreaMap lang={lang} selected={area} counts={counts} onSelect={setArea} />
          </div>
        )}
      </div>

      <p className="mb-6 text-sm text-neutral-500">
        {u.showing(filtered.length, SCHOOLS.length)}
      </p>

      {/* Results, grouped by location */}
      <div className="space-y-10">
        {groups.map((g) => (
          <section key={g.id}>
            <div className="mb-4 border-b border-black/5 pb-2">
              <h2 className="font-heading text-xl font-bold text-purple-dark">
                {areaLabel(g.id)}{" "}
                <span className="text-sm font-normal text-neutral-400">
                  ({g.schools.length})
                </span>
              </h2>
              <p className="mt-0.5 text-xs text-neutral-500">{areaCovers(g.id, g.covers)}</p>
            </div>
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {g.schools.map((s) => (
                <SchoolCard key={s.slug} school={s} shownIn={g.id} lang={lang} />
              ))}
            </div>
          </section>
        ))}
        {filtered.length === 0 && (
          <p className="py-10 text-center text-neutral-400">
            {u.none}
          </p>
        )}
      </div>
    </div>
  );
}

function SchoolCard({ school: s, shownIn, lang }: { school: School; shownIn: Area; lang: DirLang }) {
  const u = UI[lang];
  const otherAreas = s.areas.filter((a) => a !== shownIn);
  return (
    <Link
      href={`${lang === "en" ? "" : `/${lang}`}/schools/${s.slug}`}
      className="block rounded-xl border border-black/5 bg-white p-5 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md"
    >
      <h3 className="font-heading text-base font-bold text-purple-dark">
        {s.name}
      </h3>
      <div className="mt-2 flex flex-wrap gap-1.5">
        {s.curricula.map((c) => (
          <span
            key={c}
            className="rounded-full bg-teal-50 px-2 py-0.5 text-xs font-medium text-teal"
          >
            {curriculumTr(lang, c)}
          </span>
        ))}
      </div>
      <p className="mt-2 text-xs text-neutral-500">
        {s.budget === "under400k"
          ? u.cardUnder
          : s.budget === "over400k"
          ? u.cardOver
          : u.cardUnknown}
      </p>
      {otherAreas.length > 0 && (
        <p className="mt-1 text-xs text-neutral-400">
          {u.alsoIn} {otherAreas.map((a) => (lang === "en" ? AREA_LABEL[a] : AREA_TR[lang][a].label)).join(", ")}
        </p>
      )}
    </Link>
  );
}
