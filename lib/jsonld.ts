import { profile, projects, seo, type Project } from "@/lib/data";
import { siteUrl } from "@/lib/site";
import { projectImage } from "@/lib/files";

const personId = `${siteUrl}/#person`;
const siteId = `${siteUrl}/#website`;

const sameAs = [profile.linkedin, profile.github].filter(Boolean) as string[];

const knowsAbout = [
  "Software engineering", "Cloud computing", "Full-stack web development", "Next.js", "React", "TypeScript", "Node.js",
  "PostgreSQL", "Row Level Security", "Oracle Cloud Infrastructure", "Amazon Web Services", "Docker",
  "Retrieval-augmented generation", "Artificial intelligence applications", "REST APIs", "MongoDB",
];

/** Person + WebSite + ProfilePage graph for the home page. */
export function homeJsonLd(lang: "en" | "fr") {
  const description = seo.description;
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Person",
        "@id": personId,
        name: profile.name,
        givenName: "Aymane",
        familyName: "Fakihi",
        url: siteUrl,
        image: `${siteUrl}/headshot.png`,
        jobTitle: "Software & Cloud Engineering Student",
        description,
        address: { "@type": "PostalAddress", addressLocality: "Rabat", addressCountry: "MA" },
        homeLocation: { "@type": "Place", name: "Rabat, Morocco" },
        alumniOf: { "@type": "CollegeOrUniversity", name: "EMSI Rabat (École Marocaine des Sciences de l'Ingénieur)", address: { "@type": "PostalAddress", addressLocality: "Rabat", addressCountry: "MA" } },
        knowsAbout,
        knowsLanguage: ["ar", "fr", "en"],
        sameAs,
      },
      {
        "@type": "WebSite",
        "@id": siteId,
        url: siteUrl,
        name: `${profile.name} — Portfolio`,
        inLanguage: ["en", "fr"],
        publisher: { "@id": personId },
      },
      {
        "@type": "ProfilePage",
        "@id": `${siteUrl}/#profile`,
        url: siteUrl,
        name: seo.title,
        inLanguage: lang,
        isPartOf: { "@id": siteId },
        mainEntity: { "@id": personId },
      },
    ],
  };
}

/** Case-study page: CreativeWork about the project + breadcrumb. */
export function projectJsonLd(p: Project, intro: string, lang: "en" | "fr") {
  const url = `${siteUrl}/projects/${p.slug}`;
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "SoftwareApplication",
        "@id": `${url}#app`,
        name: p.title,
        description: intro,
        url: p.live || url,
        applicationCategory: "WebApplication",
        operatingSystem: "Web",
        inLanguage: lang,
        keywords: p.tech.join(", "),
        image: `${siteUrl}${projectImage(p.slug) || "/og.jpg"}`,
        author: { "@id": personId },
        creator: { "@id": personId },
        ...(p.code ? { codeRepository: p.code } : {}),
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: profile.name, item: siteUrl },
          { "@type": "ListItem", position: 2, name: p.title, item: url },
        ],
      },
    ],
  };
}

export const projectSlugs = projects.filter((p) => !p.private).map((p) => p.slug);
