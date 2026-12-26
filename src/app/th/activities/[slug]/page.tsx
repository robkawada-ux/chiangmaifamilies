import { ActivityPageTr, activityMetadata, activityParams } from "@/components/i18n/ActivitiesTr";

export const dynamicParams = false;

export function generateStaticParams() {
  return activityParams("th");
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  return activityMetadata("th", slug);
}

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  return <ActivityPageTr lang="th" slug={slug} />;
}
