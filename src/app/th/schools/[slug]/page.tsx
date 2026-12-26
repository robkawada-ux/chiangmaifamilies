import { SchoolPageTr, schoolMetadata, schoolParams } from "@/components/i18n/SchoolsTr";

export const dynamicParams = false;

export function generateStaticParams() {
  return schoolParams("th");
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  return schoolMetadata("th", slug);
}

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  return <SchoolPageTr lang="th" slug={slug} />;
}
