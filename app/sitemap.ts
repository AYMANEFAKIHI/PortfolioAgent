import type { MetadataRoute } from "next";
import { projects } from "@/lib/data";
import { siteUrl } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  // English at the root, French under /fr; every entry points to its other-language twin (hreflang).
  const page = (path: string, changeFrequency: "monthly" | "yearly", priority: number) => {
    const en = `${siteUrl}${path === "/" ? "" : path}`;
    const fr = `${siteUrl}/fr${path === "/" ? "" : path}`;
    const languages = { en, fr, "x-default": en };
    return [
      { url: en, lastModified: now, changeFrequency, priority, alternates: { languages } },
      { url: fr, lastModified: now, changeFrequency, priority: priority * 0.9, alternates: { languages } },
    ];
  };
  return [
    ...page("/", "monthly", 1),
    ...page("/about", "monthly", 0.8),
    ...projects.filter((p) => !p.private).flatMap((p) => page(`/projects/${p.slug}`, "yearly", 0.7)),
  ];
}
