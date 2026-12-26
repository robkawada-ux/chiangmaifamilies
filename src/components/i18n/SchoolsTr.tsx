import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import PageHero from "@/components/ui/PageHero";
import SchoolDirectory from "@/components/ui/SchoolDirectory";
import { SCHOOLS } from "@/lib/schools";
import { SITE } from "@/lib/seo";
import {
  schoolFees,
  feesOnEnquiry,
  feeSummary,
  formatThb,
  type SchoolFees,
  type OneTimeFees,
} from "@/lib/schoolFees";
import { AREA_TR, curriculumTr, bahtTr, longDateTr, feeRangeTr, BUDGET_TR } from "@/lib/i18n/labels";
import { SCHOOLS_TR, trMetadata, localPath, snippet, type TrLang } from "@/lib/i18n";
import * as FEES_TH from "@/lib/th/schoolFees";
import * as FEES_ZH from "@/lib/zh/schoolFees";

const FEES_TR = {
  th: {
    note: FEES_TH.FEE_NOTE_TH,
    enquiry: FEES_TH.ON_ENQUIRY_TH,
    extra: FEES_TH.EXTRA_LABEL_TH,
    row: FEES_TH.ROW_LABEL_TH,
    inclusion: FEES_TH.INCLUSION_LABEL_TH,
    oneTime: FEES_TH.ONE_TIME_LABEL_TH,
  },
  zh: {
    note: FEES_ZH.FEE_NOTE_ZH,
    enquiry: FEES_ZH.ON_ENQUIRY_ZH,
    extra: FEES_ZH.EXTRA_LABEL_ZH,
    row: FEES_ZH.ROW_LABEL_ZH,
    inclusion: FEES_ZH.INCLUSION_LABEL_ZH,
    oneTime: FEES_ZH.ONE_TIME_LABEL_ZH,
  },
};

const T = {
  th: {
    listTitle: "โรงเรียนนานาชาติในเชียงใหม่",
    listDesc: (n: number) =>
      `เปรียบเทียบโรงเรียนนานาชาติทั้ง ${n} แห่งในเชียงใหม่ตามพื้นที่ หลักสูตร และงบประมาณ พร้อมค่าเล่าเรียนปี 2026/27 ที่โรงเรียนประกาศ`,
    eyebrow: "หาโรงเรียนที่ใช่",
    subtitle:
      "ตั้งแต่แม่ริมทางทิศเหนือ ไปจนถึงหางดงและสารภีทางทิศใต้ กรองตามพื้นที่ หลักสูตร และงบประมาณ เพื่อคัดเลือกได้อย่างรวดเร็ว",
    otherCities: "กำลังพิจารณาเมืองอื่นอยู่หรือเปล่า? ดู",
    bkkSchools: "โรงเรียนนานาชาติในกรุงเทพฯ",
    and: "และ",
    phuketSchools: "โรงเรียนนานาชาติในภูเก็ต",
    back: "กลับไปหน้าโรงเรียน",
    location: "ที่ตั้ง",
    ages: "อายุ",
    language: "ภาษาที่ใช้สอน",
    fees: "ค่าเล่าเรียนต่อปี",
    founded: "ก่อตั้ง",
    fromTo: (a: string, al: string, b: string, bl: string) => `ตั้งแต่ ${a} (${al}) ถึง ${b} (${bl})`,
    range: (a: string, b: string) => `${a} ถึง ${b}`,
    fullTable: "ตารางค่าเล่าเรียนทั้งหมด",
    enquiry: "ไม่ประกาศ ต้องสอบถาม",
    enquiryNote: (d: string) => `โรงเรียนไม่ประกาศตารางค่าเล่าเรียน ตรวจสอบเมื่อ ${d}`,
    oneSource: "ช่วงราคาโดยประมาณจากคู่มือที่เผยแพร่เพียงแหล่งเดียว ยังไม่ได้รับการยืนยันจากโรงเรียน โปรดขอตารางค่าเล่าเรียนปัจจุบันจากโรงเรียน",
    published: (y: string) => `ช่วงค่าเล่าเรียนที่ประกาศปี ${y} จากชั้นต่ำสุดถึงสูงสุด ค่าเล่าเรียนเปลี่ยนทุกปี โปรดยืนยันกับโรงเรียนก่อนวางแผนงบประมาณ`,
    planning: "วางแผนล่วงหน้า",
    compare: "เปรียบเทียบโรงเรียนทั้งหมดในเชียงใหม่ →",
    bkk: "โรงเรียนในกรุงเทพฯ บน BKK Families →",
    update: "แจ้งแก้ไขข้อมูลนี้ →",
    website: "เข้าเว็บไซต์ทางการ",
    noWebsite: "ยังไม่มีเว็บไซต์ทางการในรายชื่อ ค้นหาชื่อโรงเรียนโดยตรงเพื่อหาเว็บไซต์",
    tour: "ชมวิดีโอแนะนำโรงเรียน",
    backAll: "กลับไปดูโรงเรียนทั้งหมด",
    feesH: (name: string, y: string) => `ค่าเล่าเรียน ${name} ปี ${y}`,
    feesIntro: (d?: string) => `ค่าเล่าเรียนรายปีเป็นเงินบาท อ่านจากตารางค่าเล่าเรียนของโรงเรียนเอง${d ? ` เมื่อ ${d}` : ""}`,
    partial: " โรงเรียนให้ตัวเลขต่ำสุดและสูงสุดเท่านั้น ไม่ใช่ทุกระดับชั้น",
    yearGroup: "ระดับชั้น",
    perYear: "บาทต่อปี",
    examYear: "ปีสอบ เรียกเก็บสองเทอม",
    oneTime: "ค่าธรรมเนียมแรกเข้าครั้งเดียว",
    extras: "ค่าใช้จ่ายเพิ่มเติมนอกจากค่าเล่าเรียน",
    compulsory: "บังคับ",
    perYr: "ต่อปี",
    included: "รวมในค่าเล่าเรียน",
    excluded: "ไม่รวม",
    worth: "ข้อควรรู้: ",
    source: "แหล่งข้อมูล: ",
    sourceLink: (name: string) => `ตารางค่าเล่าเรียนของ ${name}`,
    theSchool: "โรงเรียน",
    changes: " ค่าเล่าเรียนเปลี่ยนทุกปี โปรดยืนยันกับโรงเรียนก่อนวางแผนงบประมาณ",
    metaFees: (name: string, y: string) => `${name}: ค่าเล่าเรียน ${y}`,
    metaDesc: (name: string, y: string, lead: string) => `ค่าเล่าเรียน ${name} ปี ${y} จากตารางของโรงเรียนเอง: ${lead}`,
  },
  zh: {
    listTitle: "清迈国际学校",
    listDesc: (n: number) => `按区域、课程和预算比较清迈全部 ${n} 所国际学校，并列出学校公布的2026/27学年学费。`,
    eyebrow: "找到合适的学校",
    subtitle: "从北部的湄林 (Mae Rim) 到南部的杭东 (Hang Dong) 和沙拉披 (Saraphi)。按区域、课程和预算筛选，快速缩小范围。",
    otherCities: "也在考虑其他城市？请看",
    bkkSchools: "曼谷国际学校",
    and: "和",
    phuketSchools: "普吉国际学校",
    back: "返回学校列表",
    location: "位置",
    ages: "年龄",
    language: "教学语言",
    fees: "每年学费",
    founded: "创办年份",
    fromTo: (a: string, al: string, b: string, bl: string) => `从 ${a}（${al}）至 ${b}（${bl}）。`,
    range: (a: string, b: string) => `${a}至${b}`,
    fullTable: "完整学费表",
    enquiry: "未公布，需咨询",
    enquiryNote: (d: string) => `学校没有公布学费表。核查日期：${d}。`,
    oneSource: "这是来自单一公开指南的参考范围，尚未得到学校确认。请向学校索取最新学费表。",
    published: (y: string) => `学校公布的${y}学年学费范围，从最低到最高年级。学费每年都会调整，做预算前请先向学校确认。`,
    planning: "提前规划",
    compare: "比较清迈所有学校 →",
    bkk: "在 BKK Families 查看曼谷学校 →",
    update: "更新此条目 →",
    website: "访问学校官网",
    noWebsite: "暂未列出官网，请直接搜索学校名称。",
    tour: "观看校园视频",
    backAll: "返回所有学校",
    feesH: (name: string, y: string) => `${name} ${y}学年学费`,
    feesIntro: (d?: string) => `每年学费，单位为泰铢，${d ? `于${d}` : ""}从学校自己的学费表中读取。`,
    partial: "学校只提供了最低和最高的数字，并非每个年级。",
    yearGroup: "年级",
    perYear: "泰铢／年",
    examYear: "考试年级，分两个学期收费",
    oneTime: "入学一次性费用",
    extras: "学费以外的收费",
    compulsory: "必缴",
    perYr: "／年",
    included: "学费已包含",
    excluded: "不包含",
    worth: "家长须知：",
    source: "来源：",
    sourceLink: (name: string) => `${name} 学费表`,
    theSchool: "学校",
    changes: "。学费每年都会调整，做预算前请先向学校确认。",
    metaFees: (name: string, y: string) => `${name}：${y}学年学费`,
    metaDesc: (name: string, y: string, lead: string) => `${name} ${y}学年学费，来自学校自己的学费表：${lead}`,
  },
};

// ------------------------------------------------------------ listing

export function schoolsListMetadata(lang: TrLang): Metadata {
  const t = T[lang];
  return trMetadata(lang, { title: t.listTitle, description: t.listDesc(SCHOOLS.length), enPath: "/schools" });
}

export function SchoolsListTr({ lang }: { lang: TrLang }) {
  const t = T[lang];
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: t.listTitle,
    numberOfItems: SCHOOLS.length,
    itemListElement: SCHOOLS.map((s, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: s.name,
      url: `${SITE}${localPath(lang, `/schools/${s.slug}`)}`,
    })),
  };
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <PageHero eyebrow={t.eyebrow} title={t.listTitle} subtitle={t.subtitle} color="teal" />
      <div className="mx-auto max-w-6xl px-4 py-12">
        <SchoolDirectory lang={lang} />
        <p className="mt-10 text-center text-sm text-neutral-600">
          {t.otherCities}{" "}
          <a href="https://www.bkkfamilies.com/schools" className="font-semibold text-orange">{t.bkkSchools}</a>{" "}
          {t.and}{" "}
          <a href="https://www.phuketfamilies.com/schools" className="font-semibold text-orange">{t.phuketSchools}</a>
        </p>
      </div>
    </>
  );
}

// ------------------------------------------------------------ detail

/** Only schools with a translation get a page in that language. */
export function schoolParams(lang: TrLang) {
  return SCHOOLS.filter((s) => SCHOOLS_TR[lang][s.slug]).map((s) => ({ slug: s.slug }));
}

function rowLabel(lang: TrLang, label: string) {
  return FEES_TR[lang].row[label] ?? label;
}

export function schoolMetadata(lang: TrLang, slug: string): Metadata {
  const school = SCHOOLS.find((s) => s.slug === slug);
  const tr = SCHOOLS_TR[lang][slug];
  if (!school || !tr) return {};
  const t = T[lang];
  const summary = feeSummary(slug);
  const rangeYear = school.feeRange?.match(/\((\d{4}\/\d{2})\)/)?.[1];
  const year = summary?.feeYear ?? rangeYear ?? "2026/27";
  const hasFees = !!summary || (!!school.feeRange && /\d/.test(school.feeRange));
  const title = hasFees ? t.metaFees(school.name, year) : school.name;
  let description = snippet(tr.description.split("\n\n")[0]);
  if (summary) {
    const lead = summary.primary
      ? `${rowLabel(lang, summary.primary.label)} ${bahtTr(lang, summary.primary.annual)}`
      : t.range(bahtTr(lang, summary.from.annual), bahtTr(lang, summary.to.annual));
    description = snippet(t.metaDesc(school.name, summary.feeYear, lead), 160);
  }
  return trMetadata(lang, {
    title,
    description,
    enPath: `/schools/${slug}`,
    image: school.photo ? `${SITE}${school.photo}` : undefined,
  });
}

export function SchoolPageTr({ lang, slug }: { lang: TrLang; slug: string }) {
  const school = SCHOOLS.find((s) => s.slug === slug);
  const tr = SCHOOLS_TR[lang][slug];
  if (!school || !tr) notFound();
  const t = T[lang];
  const p = (path: string) => localPath(lang, path);
  const fees = schoolFees[school.slug];
  const summary = feeSummary(school.slug);
  const onEnquiry = feesOnEnquiry[school.slug];
  const paras = tr.description.split("\n\n");
  const pageUrl = `${SITE}${p(`/schools/${school.slug}`)}`;

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    url: pageUrl,
    name: school.name,
    inLanguage: lang === "th" ? "th" : "zh-Hans",
    mainEntity: {
      "@type": "School",
      name: school.name,
      areaServed: "Chiang Mai, Thailand",
      description: paras[0],
      ...(school.website ? { url: school.website } : {}),
      ...(school.photo ? { image: `${SITE}${school.photo}` } : {}),
      ...(school.founded ? { foundingDate: String(school.founded) } : {}),
    },
  };

  const tags = school.curricula.map((c) => curriculumTr(lang, c));

  return (
    <article className="mx-auto max-w-3xl">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      {school.photo ? (
        <div className="relative aspect-[16/9] w-full overflow-hidden">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={school.photo} alt={school.name} className="absolute inset-0 h-full w-full object-cover object-top" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-black/40" />
          <div className="absolute inset-0 flex flex-col justify-between px-4 py-6">
            <div className="mx-auto w-full max-w-3xl">
              <Link href={p("/schools")} className="text-sm font-semibold text-white/90 hover:text-white">
                {t.back}
              </Link>
            </div>
            <div className="mx-auto w-full max-w-3xl">
              <h1 className="font-heading text-3xl font-bold text-white md:text-4xl">{school.name}</h1>
              <div className="mt-3 flex flex-wrap gap-1.5">
                {tags.map((c) => (
                  <span key={c} className="rounded-full bg-white/20 px-2.5 py-1 text-xs font-medium text-white">{c}</span>
                ))}
              </div>
            </div>
          </div>
        </div>
      ) : (
        <div className="bg-purple px-4 py-12 text-white">
          <div className="mx-auto max-w-3xl">
            <Link href={p("/schools")} className="text-sm font-semibold text-white/80 hover:text-white">
              {t.back}
            </Link>
            <h1 className="mt-4 font-heading text-3xl font-bold md:text-4xl">{school.name}</h1>
            <div className="mt-3 flex flex-wrap gap-1.5">
              {tags.map((c) => (
                <span key={c} className="rounded-full bg-white/15 px-2.5 py-1 text-xs font-medium">{c}</span>
              ))}
            </div>
          </div>
        </div>
      )}

      <div className="px-4 py-12">
        <div className="grid gap-3 sm:grid-cols-2">
          <Fact label={t.location} value={tr.location ?? school.areas.map((a) => AREA_TR[lang][a].label).join(", ")} />
          {school.ageRange && <Fact label={t.ages} value={tr.ageRange ?? school.ageRange} />}
          {school.languageOfInstruction && (
            <Fact label={t.language} value={tr.languageOfInstruction ?? school.languageOfInstruction} />
          )}
          <div className="rounded-xl border border-black/5 bg-neutral-50 px-4 py-3">
            <p className="text-xs uppercase tracking-wide text-neutral-400">
              {t.fees}{summary ? ` ${summary.feeYear}` : ""}
            </p>
            {summary ? (
              <>
                <p className="text-sm font-semibold text-purple-dark">
                  {summary.primary
                    ? `${rowLabel(lang, summary.primary.label)}: ${bahtTr(lang, summary.primary.annual)}`
                    : t.range(bahtTr(lang, summary.from.annual), bahtTr(lang, summary.to.annual))}
                </p>
                <p className="mt-0.5 text-xs text-neutral-500">
                  {summary.primary
                    ? t.fromTo(
                        formatThb(summary.from.annual),
                        rowLabel(lang, summary.from.label),
                        formatThb(summary.to.annual),
                        rowLabel(lang, summary.to.label),
                      )
                    : t.range(rowLabel(lang, summary.from.label), rowLabel(lang, summary.to.label))}{" "}
                  <a href="#fees" className="font-semibold text-orange">{t.fullTable}</a>
                </p>
              </>
            ) : onEnquiry ? (
              <>
                <p className="text-sm font-semibold text-purple-dark">{t.enquiry}</p>
                <p className="mt-0.5 text-xs text-neutral-500">{t.enquiryNote(longDateTr(lang, onEnquiry.checked))}</p>
                {FEES_TR[lang].enquiry[school.slug] && (
                  <p className="mt-1 text-xs text-neutral-500">{FEES_TR[lang].enquiry[school.slug]}</p>
                )}
              </>
            ) : school.feeRange ? (
              <>
                <p className="text-sm font-semibold text-purple-dark">
                  {tr.feeRange ? tr.feeRange.replace(/\s*[(（][^)）]*(\d{4}\/\d{2})[^)）]*[)）]/, "") : feeRangeTr(lang, school.feeRange)}
                </p>
                <p className="mt-0.5 text-xs text-neutral-500">
                  {/\(one source\)/.test(school.feeRange)
                    ? t.oneSource
                    : t.published(school.feeRange.match(/\((\d{4}\/\d{2})\)/)?.[1] ?? "2026/27")}
                </p>
              </>
            ) : (
              <p className="text-sm font-semibold text-purple-dark">{BUDGET_TR[lang][school.budget].card}</p>
            )}
          </div>
          {school.founded && <Fact label={t.founded} value={String(school.founded)} />}
        </div>

        <div className="mt-8 space-y-4">
          {paras.map((para, i) => (
            <p key={i} className="leading-relaxed text-neutral-700">{para}</p>
          ))}
        </div>

        {fees && summary && <FeeTableTr lang={lang} fees={fees} slug={school.slug} schoolName={school.name} />}

        <div className="mt-12 rounded-xl bg-neutral-50 p-5">
          <p className="text-xs font-bold uppercase tracking-wide text-neutral-400">{t.planning}</p>
          <ul className="mt-2 grid gap-2 text-sm sm:grid-cols-3">
            <li><Link href={p("/schools")} className="font-semibold text-orange">{t.compare}</Link></li>
            <li><a href="https://www.bkkfamilies.com/schools" className="font-semibold text-orange">{t.bkk}</a></li>
            <li><Link href={p("/contact")} className="font-semibold text-orange">{t.update}</Link></li>
          </ul>
        </div>

        <div className="mt-8 flex flex-wrap items-center gap-3">
          {school.website ? (
            <a
              href={school.website}
              target="_blank"
              rel="noreferrer"
              className="inline-block rounded-full bg-orange px-6 py-3 font-semibold text-white transition hover:opacity-90"
            >
              {t.website}
            </a>
          ) : (
            <p className="text-sm text-neutral-400">{t.noWebsite}</p>
          )}
          {school.virtualTour && (
            <a
              href={school.virtualTour}
              target="_blank"
              rel="noreferrer"
              className="inline-block rounded-full border border-orange px-6 py-3 font-semibold text-orange transition hover:bg-orange hover:text-white"
            >
              {t.tour}
            </a>
          )}
        </div>

        <div className="mt-12 border-t border-black/10 pt-8">
          <Link href={p("/schools")} className="text-sm font-semibold text-orange">{t.backAll}</Link>
        </div>
      </div>
    </article>
  );
}

function Fact({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-xl border border-black/5 bg-neutral-50 px-4 py-3">
      <p className="text-xs uppercase tracking-wide text-neutral-400">{label}</p>
      <p className="text-sm font-semibold text-purple-dark">{value}</p>
    </div>
  );
}

function FeeTableTr({ lang, fees, slug, schoolName }: { lang: TrLang; fees: SchoolFees; slug: string; schoolName: string }) {
  const t = T[lang];
  const W = FEES_TR[lang];
  const rows = fees.rows ?? [];
  const oneTime = Object.entries(fees.oneTime ?? {}).filter(([, v]) => typeof v === "number") as [keyof OneTimeFees, number][];
  const sourceIsUrl = fees.sourceUrl?.startsWith("http");
  const partial = rows.length <= 2;
  const note = W.note[slug] ?? fees.note;

  return (
    <section id="fees" className="mt-12 scroll-mt-40">
      <h2 className="font-heading text-2xl font-bold text-purple-dark">{t.feesH(schoolName, fees.feeYear)}</h2>
      <p className="mt-2 text-sm text-neutral-600">
        {t.feesIntro(fees.verified ? longDateTr(lang, fees.verified) : undefined)}
        {partial ? t.partial : ""}
      </p>

      <div className="mt-5 overflow-hidden rounded-xl border border-black/10">
        <table className="w-full text-left text-sm">
          <thead className="bg-neutral-50 text-xs uppercase tracking-wide text-neutral-500">
            <tr>
              <th scope="col" className="px-4 py-2.5 font-semibold">{t.yearGroup}</th>
              <th scope="col" className="px-4 py-2.5 text-right font-semibold">{t.perYear}</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((r) => (
              <tr key={r.label} className="border-t border-black/5">
                <td className="px-4 py-2.5 text-neutral-700">
                  {W.row[r.label] ?? r.label}
                  {r.billedTerms === 2 && <span className="block text-xs text-neutral-400">{t.examYear}</span>}
                </td>
                <td className="px-4 py-2.5 text-right font-semibold tabular-nums text-purple-dark">{formatThb(r.annual)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {oneTime.length > 0 && (
        <div className="mt-6">
          <h3 className="font-heading text-lg font-bold text-purple-dark">{t.oneTime}</h3>
          <ul className="mt-2 space-y-1 text-sm text-neutral-700">
            {oneTime.map(([k, v]) => (
              <li key={k} className="flex justify-between gap-4 border-b border-black/5 py-1.5">
                <span>{W.oneTime[k]}</span>
                <span className="font-semibold tabular-nums text-purple-dark">{formatThb(v)}</span>
              </li>
            ))}
          </ul>
        </div>
      )}

      {fees.extras && fees.extras.length > 0 && (
        <div className="mt-6">
          <h3 className="font-heading text-lg font-bold text-purple-dark">{t.extras}</h3>
          <ul className="mt-2 space-y-1 text-sm text-neutral-700">
            {fees.extras.map((e) => (
              <li key={e.label} className="flex justify-between gap-4 border-b border-black/5 py-1.5">
                <span>
                  {W.extra[e.label] ?? e.label}
                  {e.compulsory && (
                    <span className="ml-2 rounded-full bg-orange/10 px-2 py-0.5 text-xs font-semibold text-orange">
                      {t.compulsory}
                    </span>
                  )}
                </span>
                <span className="whitespace-nowrap font-semibold tabular-nums text-purple-dark">
                  {formatThb(e.annualFrom)}
                  {e.annualTo ? (lang === "th" ? ` ถึง ${formatThb(e.annualTo)}` : `至${formatThb(e.annualTo)}`) : ""}{" "}
                  {t.perYr}
                </span>
              </li>
            ))}
          </ul>
        </div>
      )}

      {fees.includes?.length || fees.excludes?.length ? (
        <div className="mt-6 grid gap-4 text-sm sm:grid-cols-2">
          {fees.includes && fees.includes.length > 0 && (
            <div className="rounded-xl bg-neutral-50 p-4">
              <p className="text-xs uppercase tracking-wide text-neutral-400">{t.included}</p>
              <p className="mt-1 text-neutral-700">{fees.includes.map((i) => W.inclusion[i]).join(lang === "th" ? " " : "、")}</p>
            </div>
          )}
          {fees.excludes && fees.excludes.length > 0 && (
            <div className="rounded-xl bg-neutral-50 p-4">
              <p className="text-xs uppercase tracking-wide text-neutral-400">{t.excluded}</p>
              <p className="mt-1 text-neutral-700">{fees.excludes.map((i) => W.inclusion[i]).join(lang === "th" ? " " : "、")}</p>
            </div>
          )}
        </div>
      ) : null}

      {note && (
        <p className="mt-6 rounded-xl border-l-4 border-orange bg-orange/5 p-4 text-sm leading-relaxed text-neutral-700">
          <span className="font-semibold text-purple-dark">{t.worth}</span>
          {note}
        </p>
      )}

      <p className="mt-4 text-xs text-neutral-500">
        {t.source}
        {sourceIsUrl ? (
          <a href={fees.sourceUrl} target="_blank" rel="noreferrer" className="font-semibold text-orange">
            {t.sourceLink(schoolName)}
          </a>
        ) : (
          t.theSchool
        )}
        {t.changes}
      </p>
    </section>
  );
}
