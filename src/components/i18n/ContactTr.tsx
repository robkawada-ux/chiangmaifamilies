import type { Metadata } from "next";
import PageHero from "@/components/ui/PageHero";
import { CONTACT_EMAIL, SISTER_SITE } from "@/lib/seo";
import { SLOT_SPECS } from "@/lib/ads";
import { trMetadata, type TrLang } from "@/lib/i18n";

const T = {
  th: {
    title: "ติดต่อและลงโฆษณา",
    description:
      "ติดต่อ Chiang Mai Families หรือลงโฆษณาถึงครอบครัวในเชียงใหม่ ด้วยแพ็กเกจที่รวม BKK Families และชุมชนในกรุงเทพฯ ได้",
    eyebrow: "หาทางเลือกที่เหมาะกับคุณ",
    hero: "ติดต่อเรา",
    subtitle: "มีโรงเรียนที่อยากให้เพิ่ม ข้อมูลที่ต้องแก้ไข หรือคำถามเรื่องโฆษณา? เราอ่านทุกข้อความ",
    email: "อีเมล",
    sister: "เว็บไซต์พี่น้อง",
    sisterName: `${SISTER_SITE.name} กรุงเทพฯ`,
    replyLang: "เราตอบเป็นภาษาอังกฤษ แต่ส่งข้อความมาเป็นภาษาไทยได้เลย",
    listH: "โรงเรียน: ลงรายชื่อฟรี",
    listBody:
      "โรงเรียนนานาชาติที่ได้รับอนุญาตทุกแห่งในเชียงใหม่ได้ลงรายชื่อฟรีพร้อมหน้าของตัวเอง หากโรงเรียนของคุณยังไม่มีในรายชื่อ หรือข้อมูลในหน้าไม่เป็นปัจจุบัน ส่งตารางค่าเล่าเรียนปัจจุบันและรูปวิทยาเขตที่ยินดีให้เราใช้มาทางอีเมล แล้วเราจะอัปเดตให้",
    adEyebrow: "ลงโฆษณากับเรา",
    adH: "เข้าถึงครอบครัวในเชียงใหม่ กรุงเทพฯ และภูเก็ต",
    adBody: `Chiang Mai Families คือฉบับภาคเหนือของ ${SISTER_SITE.name} ไดเรกทอรีสำหรับครอบครัวที่อยู่เบื้องหลังชุมชน Bangkok Expat Families ครอบครัวที่กำลังหาข้อมูลโรงเรียนหรือวางแผนย้ายมาเชียงใหม่จะเข้ามาที่นี่ และหลายครอบครัวย้ายมาจากกรุงเทพฯ แพ็กเกจครอบคลุมได้ทั้งเว็บไซต์เดียวหรือหลายเว็บไซต์`,
    stats: [
      ["3 เว็บไซต์", `Chiang Mai Families, ${SISTER_SITE.name} และ Phuket Families จองรวมหรือแยกก็ได้`],
      ["เกือบ 40,000", "สมาชิกในกลุ่ม Facebook Bangkok Expat Families ใช้ได้ในแพ็กเกจรวม"],
      ["ตั้งแต่ปี 2012", "ช่วยครอบครัวในประเทศไทยเลือกโรงเรียน แพทย์ และกิจกรรม"],
    ],
    forH: "สร้างมาเพื่อธุรกิจที่ครอบครัวค้นหาจริง",
    for: [
      ["โรงเรียน", "ตลาดโรงเรียนในเชียงใหม่เติบโตต่อเนื่อง และครอบครัวเปรียบเทียบทุกตัวเลือกก่อนย้าย รายชื่อแนะนำทำให้โรงเรียนของคุณอยู่ตรงหน้าพวกเขาในช่วงที่กำลังตัดสินใจ"],
      ["การแพทย์และประกันภัย", "ครอบครัวที่เพิ่งย้ายมาเชียงใหม่ต้องการกุมารแพทย์ ทันตแพทย์ และประกันสุขภาพแทบจะทันที และพวกเขามองหาคนที่ไว้ใจได้"],
      ["บริการครอบครัวและอื่นๆ", "วิลล่าและอสังหาริมทรัพย์ บริษัทขนย้าย ติวเตอร์ โรงเรียนสอนว่ายน้ำ ศูนย์กิจกรรม ร้านอาหารและรีสอร์ตที่เหมาะกับเด็ก หากครอบครัวที่ย้ายมาเชียงใหม่ต้องการ พวกเขากำลังค้นหาอยู่"],
    ],
    placementsH: "รูปแบบโฆษณา",
    banners: "แบนเนอร์หน้าแรก",
    bannerItems: ["✓ แบนเนอร์ด้านบน (เป็นเจ้าของคนเดียว ไม่สลับกับรายอื่น)", "✓ แบนเนอร์ด้านข้าง (บน กลาง หรือล่าง)"],
    bannerSpec: (top: string, side: string) => `ขนาดไฟล์แบนเนอร์: ${top} สำหรับแบนเนอร์ด้านบน ${side} สำหรับด้านข้าง ทุกแบนเนอร์มีป้ายระบุว่าเป็นผู้สนับสนุน`,
    featured: "รายชื่อแนะนำและแพ็กเกจรวม",
    featuredItems: ["✓ รายชื่อโรงเรียนแนะนำในไดเรกทอรีเชียงใหม่", "✓ บทความที่ได้รับการสนับสนุน ระบุชัดเจน", `✓ แพ็กเกจรวมกับ ${SISTER_SITE.name} และกลุ่มในกรุงเทพฯ`],
    honest: "รีวิวของเราไม่มีการขาย บทความที่ได้รับการสนับสนุนเขียนโดยผู้ลงโฆษณาและแก้ไขโดยเรา และทุกอย่างที่เป็นการจ่ายเงินจะระบุชัดเจนว่าได้รับการสนับสนุน",
    ctaH: "ให้ธุรกิจของคุณอยู่ตรงหน้าครอบครัวในเชียงใหม่",
    ctaBody: "เล่าให้เราฟังสักนิดว่าคุณมีบริการอะไร แล้วเราจะจัดแพ็กเกจที่ตรงกับเป้าหมายและงบประมาณของคุณ",
    ctaEmail: `อีเมล ${CONTACT_EMAIL}`,
    ctaLine: "เพิ่มเราใน LINE: bachsuites",
  },
  zh: {
    title: "联系我们与广告合作",
    description: "联系 Chiang Mai Families，或向清迈的家庭投放广告，方案可包含 BKK Families 及其曼谷社群。",
    eyebrow: "找到适合你的方案",
    hero: "联系我们",
    subtitle: "想推荐一所学校、提交更正，或咨询广告？每条消息我们都会阅读。",
    email: "电子邮件",
    sister: "姐妹网站",
    sisterName: `${SISTER_SITE.name}，曼谷`,
    replyLang: "我们用英文回复，但欢迎用中文给我们发消息。",
    listH: "学校：免费收录",
    listBody:
      "清迈每一所持牌国际学校都可以免费收录并拥有自己的页面。如果你的学校还没有列出，或页面信息已经过时，请把最新的学费表和一张允许我们使用的校园照片发到我们的邮箱，我们会更新。",
    adEyebrow: "广告合作",
    adH: "触达清迈、曼谷和普吉的家庭。",
    adBody: `Chiang Mai Families 是 ${SISTER_SITE.name} 的泰北版，${SISTER_SITE.name} 是 Bangkok Expat Families 社群背后的家庭名录网站。正在研究学校或计划搬到清迈的家庭会来到这里，其中很多来自曼谷。广告方案可以覆盖一个或多个网站。`,
    stats: [
      ["3 个网站", `Chiang Mai Families、${SISTER_SITE.name} 和 Phuket Families，可组合或单独预订`],
      ["近4万", "Bangkok Expat Families Facebook 群组成员，可加入组合方案"],
      ["始于2012年", "帮助泰国的家庭选择学校、医生和活动"],
    ],
    forH: "为家庭真正会搜索的商家而建",
    for: [
      ["学校", "清迈的学校市场持续增长，家庭在搬家前会比较每一个选择。推荐收录能让你的学校在他们做决定时出现在眼前。"],
      ["医疗与保险", "刚到清迈的家庭几乎马上就需要儿科医生、牙医和医疗保险，而且他们会寻找值得信赖的选择。"],
      ["家庭服务及更多", "别墅和房地产、搬家公司、家教、游泳学校、活动中心、适合儿童的餐厅和度假村。只要是搬来清迈的家庭需要的，他们都在搜索。"],
    ],
    placementsH: "广告位",
    banners: "首页横幅",
    bannerItems: ["✓ 顶部横幅（独家，不轮播）", "✓ 侧边栏广告位（上、中或下）"],
    bannerSpec: (top: string, side: string) => `横幅尺寸：顶部横幅 ${top}，侧边栏 ${side}。所有横幅都会标注为赞助内容。`,
    featured: "推荐收录与组合方案",
    featuredItems: ["✓ 清迈名录中的推荐学校条目", "✓ 赞助文章，清楚标注", `✓ 与 ${SISTER_SITE.name} 及曼谷群组的组合方案`],
    honest: "我们的评价从不出售。赞助文章由广告主撰写、由我们编辑，所有付费内容都会清楚标注为赞助。",
    ctaH: "让清迈的家庭看到你的生意。",
    ctaBody: "简单介绍一下你提供的服务，我们会为你量身定制符合目标和预算的方案。",
    ctaEmail: `发邮件至 ${CONTACT_EMAIL}`,
    ctaLine: "添加我们的 LINE：bachsuites",
  },
};

export function contactMetadata(lang: TrLang): Metadata {
  const t = T[lang];
  return trMetadata(lang, { title: t.title, description: t.description, enPath: "/contact" });
}

export default function ContactTr({ lang }: { lang: TrLang }) {
  const t = T[lang];
  return (
    <>
      <PageHero eyebrow={t.eyebrow} title={t.hero} subtitle={t.subtitle} color="purple" />
      <div className="mx-auto max-w-6xl px-4 py-12">
        <div className="grid gap-4 sm:grid-cols-3">
          <a href={`mailto:${CONTACT_EMAIL}`} className="rounded-xl bg-teal p-6 text-center text-white transition hover:opacity-90">
            <p className="text-xs uppercase tracking-wide text-white/80">{t.email}</p>
            <p className="mt-1 font-heading text-lg font-bold">{CONTACT_EMAIL}</p>
          </a>
          <a
            href="https://line.me/ti/p/~bachsuites"
            target="_blank"
            rel="noreferrer"
            className="rounded-xl bg-orange p-6 text-center text-white transition hover:opacity-90"
          >
            <p className="text-xs uppercase tracking-wide text-white/80">LINE</p>
            <p className="mt-1 font-heading text-lg font-bold">bachsuites</p>
          </a>
          <a href={SISTER_SITE.url} className="rounded-xl bg-green p-6 text-center text-white transition hover:opacity-90">
            <p className="text-xs uppercase tracking-wide text-white/80">{t.sister}</p>
            <p className="mt-1 font-heading text-lg font-bold">{t.sisterName}</p>
          </a>
        </div>
        <p className="mt-4 text-center text-sm text-neutral-500">{t.replyLang}</p>

        <div className="mt-12 rounded-xl border border-black/5 bg-sand p-6">
          <h2 className="font-heading text-xl font-bold text-purple-dark">{t.listH}</h2>
          <p className="mt-2 text-sm leading-relaxed text-neutral-700">{t.listBody}</p>
        </div>

        <div id="advertise" className="mt-20 scroll-mt-32">
          <p className="text-xs font-bold uppercase tracking-wide text-orange">{t.adEyebrow}</p>
          <h2 className="mt-2 font-heading text-3xl font-bold text-purple-dark md:text-4xl">{t.adH}</h2>
          <p className="mt-4 max-w-3xl text-lg text-neutral-600">{t.adBody}</p>
          <div className="mt-10 grid gap-6 sm:grid-cols-3">
            {t.stats.map(([big, small], i) => (
              <div key={big} className={`rounded-xl p-6 text-white ${["bg-purple", "bg-teal", "bg-green"][i]}`}>
                <p className="font-heading text-3xl font-bold">{big}</p>
                <p className="mt-1 text-sm text-white/80">{small}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-20">
          <h2 className="font-heading text-2xl font-bold text-purple-dark">{t.forH}</h2>
          <div className="mt-8 grid gap-6 md:grid-cols-3">
            {t.for.map(([h, body]) => (
              <div key={h} className="rounded-xl border border-black/5 bg-white p-6 shadow-sm">
                <h3 className="font-heading text-lg font-bold text-purple-dark">{h}</h3>
                <p className="mt-2 text-sm leading-relaxed text-neutral-600">{body}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-20">
          <h2 className="font-heading text-2xl font-bold text-purple-dark">{t.placementsH}</h2>
          <div className="mt-8 grid gap-6 sm:grid-cols-2">
            <div className="rounded-xl border border-black/5 bg-white p-6 shadow-sm">
              <h3 className="font-heading text-lg font-bold text-purple-dark">{t.banners}</h3>
              <ul className="mt-3 space-y-1 text-sm text-neutral-600">
                {t.bannerItems.map((i) => <li key={i}>{i}</li>)}
              </ul>
              <p className="mt-3 text-xs text-neutral-500">
                {t.bannerSpec(SLOT_SPECS["home-top"].size, SLOT_SPECS["home-sidebar-top"].size)}
              </p>
            </div>
            <div className="rounded-xl border border-black/5 bg-white p-6 shadow-sm">
              <h3 className="font-heading text-lg font-bold text-purple-dark">{t.featured}</h3>
              <ul className="mt-3 space-y-1 text-sm text-neutral-600">
                {t.featuredItems.map((i) => <li key={i}>{i}</li>)}
              </ul>
            </div>
          </div>
          <p className="mt-6 text-sm text-neutral-600">{t.honest}</p>
        </div>

        <div className="mt-20 rounded-2xl bg-purple-dark px-8 py-12 text-center text-white">
          <h2 className="font-heading text-3xl font-bold">{t.ctaH}</h2>
          <p className="mx-auto mt-3 max-w-xl text-white/80">{t.ctaBody}</p>
          <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <a href={`mailto:${CONTACT_EMAIL}`} className="rounded-full bg-orange px-8 py-3 font-semibold text-white transition hover:opacity-90">
              {t.ctaEmail}
            </a>
            <a
              href="https://line.me/ti/p/~bachsuites"
              target="_blank"
              rel="noreferrer"
              className="rounded-full border-2 border-white px-8 py-3 font-semibold text-white transition hover:bg-white hover:text-purple-dark"
            >
              {t.ctaLine}
            </a>
          </div>
        </div>
      </div>
    </>
  );
}
