import type { MetadataRoute } from "next";
import { SCHOOLS } from "@/lib/schools";
import { ACTIVITIES } from "@/lib/activities";
import { CAMPS } from "@/lib/camps";
import { ARTICLES } from "@/lib/articles";
import { SITE } from "@/lib/seo";
import { TH_LAUNCHED, ZH_LAUNCHED, twinPaths, hreflangLanguages, localPath, type TrLang } from "@/lib/i18n";

export const baseUrl = SITE;

export default function sitemap(): MetadataRoute.Sitemap {
  const staticPages: MetadataRoute.Sitemap = [
    { url: baseUrl, changeFrequency: "weekly", priority: 1 },
    { url: `${baseUrl}/schools`, changeFrequency: "weekly", priority: 0.9 },
    { url: `${baseUrl}/camps`, changeFrequency: "weekly", priority: 0.9 },
    { url: `${baseUrl}/activities`, changeFrequency: "weekly", priority: 0.9 },
    { url: `${baseUrl}/contact`, changeFrequency: "yearly", priority: 0.3 },
    // The guides listing joins the sitemap once it has something in it.
    ...(ARTICLES.length > 0
      ? [{ url: `${baseUrl}/blog`, changeFrequency: "weekly" as const, priority: 0.8 }]
      : []),
  ];

  const articlePages: MetadataRoute.Sitemap = ARTICLES.map((a) => ({
    url: `${baseUrl}/blog/${a.slug}`,
    lastModified: new Date(a.updated ?? a.date),
    changeFrequency: "monthly" as const,
    priority: 0.8,
  }));

  const schoolPages: MetadataRoute.Sitemap = SCHOOLS.map((s) => ({
    url: `${baseUrl}/schools/${s.slug}`,
    changeFrequency: "monthly" as const,
    priority: 0.7,
  }));

  const activityPages: MetadataRoute.Sitemap = ACTIVITIES.map((a) => ({
    url: `${baseUrl}/activities/${a.slug}`,
    lastModified: new Date(a.lastVerified),
    changeFrequency: "monthly" as const,
    priority: 0.6,
  }));

  const campPages: MetadataRoute.Sitemap = CAMPS.map((c) => ({
    url: `${baseUrl}/camps/${c.slug}`,
    lastModified: new Date(c.lastVerified),
    changeFrequency: "weekly" as const,
    priority: 0.7,
  }));

  const english = [...staticPages, ...articlePages, ...schoolPages, ...campPages, ...activityPages];

  // Thai and Chinese twins. Every page that exists in more than one launched
  // language lists all its versions (hreflang alternates), and each
  // translated URL is listed in its own right with the same alternates.
  const langs: TrLang[] = [...(TH_LAUNCHED ? ["th" as const] : []), ...(ZH_LAUNCHED ? ["zh" as const] : [])];
  const twins = Object.fromEntries(langs.map((l) => [l, new Set(twinPaths(l))])) as Record<TrLang, Set<string>>;
  const out: MetadataRoute.Sitemap = [];
  for (const entry of english) {
    const enPath = entry.url === baseUrl ? "/" : entry.url.slice(baseUrl.length);
    const has = langs.filter((l) => twins[l].has(enPath));
    if (has.length === 0) {
      out.push(entry);
      continue;
    }
    const alternates = { languages: hreflangLanguages(enPath) };
    out.push({ ...entry, alternates });
    for (const l of has) {
      out.push({ ...entry, url: `${baseUrl}${localPath(l, enPath)}`, alternates });
    }
  }
  return out;
}
