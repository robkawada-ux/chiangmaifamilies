import { CampsListTr, campsListMetadata } from "@/components/i18n/CampsTr";

// Daily, like the English page: camp weeks and featured placements change by date.
export const revalidate = 86400;
export const metadata = campsListMetadata("th");

export default function Page() {
  return <CampsListTr lang="th" />;
}
