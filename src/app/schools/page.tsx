import type { Metadata } from "next";
import { og } from "@/lib/seo";
import PageHero from "@/components/ui/PageHero";
import SchoolDirectory from "@/components/ui/SchoolDirectory";
import { SCHOOLS } from "@/lib/schools";
import { SITE } from "@/lib/seo";

export const metadata: Metadata = {
  alternates: { canonical: "/schools" },
  title: "International Schools in Chiang Mai",
  description:
    `Compare all ${SCHOOLS.length} international schools in Chiang Mai by area, curriculum and budget, with 2026/27 fees where schools publish them.`,
  openGraph: og({
    title: "International Schools in Chiang Mai",
    description:
      `Compare all ${SCHOOLS.length} international schools in Chiang Mai by area, curriculum and budget, with 2026/27 fees where schools publish them.`,
    path: "/schools",
  }),
};

const jsonLd = [
  {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: SITE },
      { "@type": "ListItem", position: 2, name: "Schools", item: `${SITE}/schools` },
    ],
  },
  {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "International schools in Chiang Mai",
    numberOfItems: SCHOOLS.length,
    itemListElement: SCHOOLS.map((s, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: s.name,
      url: `${SITE}/schools/${s.slug}`,
    })),
  },
];

export default function SchoolsPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <PageHero
        eyebrow="Find the right fit"
        title="International Schools in Chiang Mai"
        subtitle="From Mae Rim in the north to Hang Dong and Saraphi in the south. Filter by area, curriculum and budget to narrow it down fast."
        color="teal"
      />
      <div className="mx-auto max-w-6xl px-4 py-12">
        <SchoolDirectory />
        <p className="mt-10 text-center text-sm text-neutral-600">
          Considering other cities? See{" "}
          <a href="https://www.bkkfamilies.com/schools" className="font-semibold text-orange">international schools in Bangkok</a>{" "}
          and{" "}
          <a href="https://www.phuketfamilies.com/schools" className="font-semibold text-orange">international schools in Phuket</a>.
        </p>
      </div>
    </>
  );
}
