import { CampPageTr, campMetadata, campParams } from "@/components/i18n/CampsTr";

export const revalidate = 86400;
export const dynamicParams = false;

export function generateStaticParams() {
  return campParams("th");
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  return campMetadata("th", slug);
}

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  return <CampPageTr lang="th" slug={slug} />;
}
