import { SchoolPageTr, schoolMetadata, schoolParams } from "@/components/i18n/SchoolsTr";

export const dynamicParams = false;

export function generateStaticParams() {
  return schoolParams("zh");
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  return schoolMetadata("zh", slug);
}

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  return <SchoolPageTr lang="zh" slug={slug} />;
}
