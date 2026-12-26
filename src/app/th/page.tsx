import HomeTr, { homeMetadata } from "@/components/i18n/HomeTr";

// Same schedule as the English homepage, so booked banners start and end on their dates.
export const revalidate = 21600;
export const metadata = homeMetadata("th");

export default function Page() {
  return <HomeTr lang="th" />;
}
