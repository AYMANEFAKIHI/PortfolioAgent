import { headers } from "next/headers";
import type { Lang } from "./content";

/** Path of the current page without the language prefix ("/", "/about", "/projects/x"). Set by middleware.ts. */
export async function getPath(): Promise<string> {
  try {
    return (await headers()).get("x-path") || "/";
  } catch {
    return "/";
  }
}

/** Public URL path of a page in a language: English at the root, French under /fr. */
export function langUrl(lang: Lang, path: string): string {
  if (lang === "en") return path;
  return path === "/" ? "/fr" : `/fr${path}`;
}

/** Canonical + hreflang alternates for a page (relative URLs, resolved against metadataBase). */
export function pageAlternates(lang: Lang, path: string) {
  return {
    canonical: langUrl(lang, path),
    languages: {
      en: langUrl("en", path),
      fr: langUrl("fr", path),
      "x-default": langUrl("en", path),
    },
  };
}
