"use client";

import { useState } from "react";
import { AREAS, type Area } from "@/lib/schools";
import { AREA_TR } from "@/lib/i18n/labels";

type MapLang = "en" | "th" | "zh";

/** Words on the map, per language. Landmarks follow REGIONS order. */
const MAP_T: Record<"th" | "zh", {
  short: Record<Area, string>;
  landmarks: Record<Area, string[]>;
  ping: string; doi: string; old: string; airport: string;
  schools: (n: number) => string;
  aria: string; notToScale: string; landmarksTitle: string;
  showAll: string; showHere: string; pickTitle: string; pickBody: string; clear: string;
}> = {
  th: {
    short: { north: "ทิศเหนือ", city: "ในเมือง", southwest: "ตะวันตกเฉียงใต้", southeast: "ตะวันออกเฉียงใต้" },
    landmarks: {
      north: ["ตัวอำเภอแม่ริม", "หุบเขาแม่สา", "สวนพฤกษศาสตร์สมเด็จพระนางเจ้าสิริกิติ์", "มหาวิทยาลัยแม่โจ้", "สันผีเสื้อ"],
      city: ["เมืองเก่าและคูเมือง", "นิมมานและ Maya", "Central Festival", "ตลาดวโรรส", "ท่าอากาศยานเชียงใหม่"],
      southwest: ["ถนนคลองชลประทาน", "แม่เหียะ", "อุทยานหลวงราชพฤกษ์", "เชียงใหม่ไนท์ซาฟารี", "ตัวอำเภอหางดง"],
      southeast: ["ซุปเปอร์ไฮเวย์เชียงใหม่ลำปาง", "ห้าง Promenada", "เวียงกุมกาม", "ตัวอำเภอสารภี", "หนองผึ้ง"],
    },
    ping: "แม่น้ำปิง", doi: "ดอยสุเทพ", old: "เมืองเก่า", airport: "สนามบิน",
    schools: (n) => `${n} โรงเรียน`,
    aria: "แผนที่เชียงใหม่แบ่งเป็นสี่พื้นที่โรงเรียน",
    notToScale: "แผนที่อย่างง่าย ไม่ได้ตามมาตราส่วน",
    landmarksTitle: "จุดสังเกต",
    showAll: "แสดงทุกพื้นที่",
    showHere: "แสดงโรงเรียนในพื้นที่นี้",
    pickTitle: "เลือกฝั่งของเมือง",
    pickBody: "แตะพื้นที่บนแผนที่เพื่อดูโรงเรียนในพื้นที่นั้น ชี้หรือแตะพื้นที่เพื่อดูจุดสังเกต จะได้รู้ว่าบ้านของคุณอยู่ในพื้นที่ใด โรงเรียนนานาชาติส่วนใหญ่อยู่นอกเมืองเก่า ที่หางดงทางทิศตะวันตกเฉียงใต้ หรือริมถนนซุปเปอร์ไฮเวย์เชียงใหม่ลำปางทางทิศตะวันออกเฉียงใต้ และการรับส่งลูกส่วนใหญ่ใช้รถยนต์หรือรถโรงเรียน",
    clear: "แตะพื้นที่ที่เลือกอีกครั้งเพื่อยกเลิก",
  },
  zh: {
    short: { north: "北部", city: "市区", southwest: "西南部", southeast: "东南部" },
    landmarks: {
      north: ["湄林 (Mae Rim) 镇", "湄沙谷 (Mae Sa)", "诗丽吉王后植物园", "湄州大学 (Maejo University)", "San Phi Suea"],
      city: ["清迈古城和护城河", "宁曼路与 Maya", "Central Festival", "瓦洛洛市场 (Warorot)", "清迈国际机场"],
      southwest: ["运河路 (Canal Road)", "Mae Hia", "皇家花园 (Royal Park Rajapruek)", "清迈夜间动物园 (Night Safari)", "杭东 (Hang Dong) 镇"],
      southeast: ["清迈至南邦超级公路", "Promenada 购物中心", "清迈古城遗址 (Wiang Kum Kam)", "沙拉披 (Saraphi) 镇", "Nong Phueng"],
    },
    ping: "滨河", doi: "素贴山", old: "古城", airport: "机场",
    schools: (n) => `${n}所学校`,
    aria: "清迈地图，分为四个学校区域",
    notToScale: "简化地图，未按比例绘制。",
    landmarksTitle: "地标",
    showAll: "显示所有区域",
    showHere: "显示这里的学校",
    pickTitle: "选择你住在城市的哪一边",
    pickBody: "点击地图上的区域即可查看该区域的学校。将鼠标移到或点击某个区域可以看到它的地标，帮助你判断自己住在哪个区域。大多数国际学校不在古城内，而是在西南部的杭东 (Hang Dong)，或东南部的清迈至南邦超级公路沿线，接送孩子大多靠私家车或校车。",
    clear: "再次点击已选区域即可取消选择。",
  },
};

// A simplified, not-to-scale map of Chiang Mai split into the four directory
// areas. The shapes only need to put each area on the right side of the city
// relative to the others; the landmarks do the real work of telling a parent
// which area they live in. Doi Suthep, the Ping River, the old city moat and
// the airport are drawn on top as orientation only.
const REGIONS: {
  id: Area;
  short: string;
  points: string;
  label: [number, number];
  landmarks: string[];
}[] = [
  {
    id: "north",
    short: "North",
    points: "30,20 370,20 370,150 265,160 140,160 30,150",
    label: [200, 88],
    landmarks: ["Mae Rim town", "Mae Sa valley", "Queen Sirikit Botanic Garden", "Maejo University", "San Phi Suea"],
  },
  {
    id: "city",
    short: "City",
    points: "140,160 265,160 300,205 292,292 200,305 112,292 104,212",
    label: [266, 236],
    landmarks: ["The Old City and the moat", "Nimman and Maya", "Central Festival", "Warorot Market", "Chiang Mai Airport"],
  },
  {
    id: "southwest",
    short: "Southwest",
    points: "30,150 140,160 104,212 112,292 200,305 200,440 30,440",
    label: [110, 372],
    landmarks: ["Canal Road", "Mae Hia", "Royal Park Rajapruek", "Night Safari", "Hang Dong town"],
  },
  {
    id: "southeast",
    short: "Southeast",
    points: "265,160 370,150 370,440 200,440 200,305 292,292 300,205",
    label: [290, 372],
    landmarks: ["Lampang Superhighway", "Promenada mall", "Wiang Kum Kam", "Saraphi town", "Nong Phueng"],
  },
];

export default function SchoolAreaMap({
  selected,
  counts,
  onSelect,
  lang = "en",
}: {
  lang?: MapLang;
  selected: "All" | Area;
  counts: Record<Area, number>;
  onSelect: (area: "All" | Area) => void;
}) {
  const [hover, setHover] = useState<Area | null>(null);
  const focus = hover ?? (selected === "All" ? null : selected);
  const info = focus ? AREAS.find((a) => a.id === focus) : null;
  const region = focus ? REGIONS.find((r) => r.id === focus) : null;
  const t = lang === "en" ? null : MAP_T[lang];
  const areaLabel = (id: Area) => (t ? AREA_TR[lang as "th" | "zh"][id].label : AREAS.find((a) => a.id === id)?.label);
  const areaCovers = (id: Area) => (t ? AREA_TR[lang as "th" | "zh"][id].covers : AREAS.find((a) => a.id === id)?.covers);
  const schoolsText = (n: number) => (t ? t.schools(n) : `${n} ${n === 1 ? "school" : "schools"}`);

  return (
    <div className="grid gap-5 md:grid-cols-[3fr_2fr]">
      <div>
        <svg
          viewBox="0 0 400 460"
          className="mx-auto h-auto w-full max-w-sm select-none"
          role="group"
          aria-label={t ? t.aria : "Map of Chiang Mai divided into four school areas"}
        >
          <rect x={0} y={0} width={400} height={460} rx={16} fill="#EDF6F9" />
          {REGIONS.map((r) => {
            const isSelected = selected === r.id;
            const isHover = hover === r.id;
            return (
              <polygon
                key={r.id}
                points={r.points}
                role="button"
                tabIndex={0}
                aria-pressed={isSelected}
                aria-label={`${areaLabel(r.id)}, ${schoolsText(counts[r.id])}`}
                onClick={() => onSelect(isSelected ? "All" : r.id)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    onSelect(isSelected ? "All" : r.id);
                  }
                }}
                onMouseEnter={() => setHover(r.id)}
                onMouseLeave={() => setHover(null)}
                onFocus={() => setHover(r.id)}
                onBlur={() => setHover(null)}
                className="cursor-pointer outline-none transition-colors"
                style={{
                  fill: isSelected ? "#2F6B4F" : isHover ? "#FBEDE9" : "#F5EEE1",
                  stroke: isHover && !isSelected ? "#C8553D" : "#FFFFFF",
                  strokeWidth: 3,
                  strokeLinejoin: "round",
                }}
              />
            );
          })}
          {/* Orientation: Ping River, Doi Suthep, the old city moat, the airport */}
          <g pointerEvents="none">
            <path d="M 236 20 C 240 90, 222 130, 232 165 S 214 250, 206 300 S 196 390, 204 440" fill="none" stroke="#6FB3C8" strokeWidth={5} strokeLinecap="round" opacity={0.8} />
            <text x={244} y={140} fontSize={10} fill="#3d7f93" stroke="#FFFFFF" strokeWidth={3} paintOrder="stroke">{t ? t.ping : "Ping River"}</text>
            <path d="M 34 206 L 58 176 L 72 190 L 86 168 L 108 204 Z" fill="#8DB89A" stroke="#2F6B4F" strokeWidth={1.5} strokeLinejoin="round" />
            <text x={36} y={222} fontSize={10} fontWeight={600} fill="#2F6B4F" stroke="#FFFFFF" strokeWidth={3} paintOrder="stroke">{t ? t.doi : "Doi Suthep"}</text>
            <rect x={148} y={196} width={30} height={30} fill="none" stroke="#C8553D" strokeWidth={2.5} rx={2} />
            <text x={163} y={242} fontSize={9} textAnchor="middle" fill="#7a3324" stroke="#FFFFFF" strokeWidth={3} paintOrder="stroke">{t ? t.old : "Old City"}</text>
            <circle cx={150} cy={274} r={5} fill="#FFFFFF" stroke="#2E2420" strokeWidth={2} />
            <text x={160} y={278} fontSize={10} fontWeight={600} fill="#333333" stroke="#FFFFFF" strokeWidth={3} paintOrder="stroke">{t ? t.airport : "Airport"}</text>
          </g>
          {REGIONS.map((r) => {
            const isSelected = selected === r.id;
            return (
              <g key={r.id} pointerEvents="none" textAnchor="middle">
                <text
                  x={r.label[0]}
                  y={r.label[1]}
                  fontSize={14}
                  fontWeight={700}
                  fill={isSelected ? "#FFFFFF" : "#2E2420"}
                >
                  {t ? t.short[r.id] : r.short}
                </text>
                <text
                  x={r.label[0]}
                  y={r.label[1] + 16}
                  fontSize={11}
                  fill={isSelected ? "#FFFFFF" : "#555555"}
                >
                  {schoolsText(counts[r.id])}
                </text>
              </g>
            );
          })}
        </svg>
        <p className="mt-1 text-center text-xs text-neutral-400">{t ? t.notToScale : "Simplified map, not to scale."}</p>
      </div>

      <div className="rounded-xl border border-black/5 bg-neutral-50 p-5 text-sm">
        {info && region ? (
          <>
            <h3 className="font-heading text-lg font-bold text-purple-dark">{areaLabel(info.id)}</h3>
            <p className="mt-1 text-neutral-600">{areaCovers(info.id)}</p>
            <p className="mt-4 text-xs font-bold uppercase tracking-wide text-neutral-500">
              {t ? t.landmarksTitle : "Landmarks"}
            </p>
            <ul className="mt-1.5 space-y-1 text-neutral-700">
              {(t ? t.landmarks[region.id] : region.landmarks).map((l) => (
                <li key={l}>📍 {l}</li>
              ))}
            </ul>
            <p className="mt-4 font-semibold text-purple-dark">
              {schoolsText(counts[info.id])}
            </p>
            {selected === info.id ? (
              <button
                type="button"
                onClick={() => onSelect("All")}
                className="mt-3 text-sm font-semibold text-teal hover:underline"
              >
                {t ? t.showAll : "Show all areas"}
              </button>
            ) : (
              <button
                type="button"
                onClick={() => onSelect(info.id)}
                className="mt-3 rounded-full bg-orange px-4 py-2 text-sm font-semibold text-white hover:opacity-90"
              >
                {t ? t.showHere : "Show schools here"}
              </button>
            )}
          </>
        ) : (
          <>
            <h3 className="font-heading text-lg font-bold text-purple-dark">{t ? t.pickTitle : "Pick your side of the city"}</h3>
            <p className="mt-2 text-neutral-600">
              {t ? t.pickBody : <>Tap an area on the map to see the schools there. Hover over or tap an area to see its
              landmarks, so you can tell which one you live in. Most international schools are
              outside the old city, in Hang Dong to the southwest or along the Lampang Superhighway
              to the southeast, and the school run is mostly by car or school bus.</>}
            </p>
            <p className="mt-3 text-neutral-600">{t ? t.clear : "Tap the selected area again to clear it."}</p>
          </>
        )}
      </div>
    </div>
  );
}
