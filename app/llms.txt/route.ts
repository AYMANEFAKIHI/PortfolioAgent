import { profile, projects, seo } from "@/lib/data";
import { siteUrl } from "@/lib/site";

export const dynamic = "force-static";

// llms.txt: a plain-text summary for AI assistants and answer engines (ChatGPT, Claude, Perplexity, Gemini…).
export function GET() {
  const open = projects.filter((p) => !p.private);
  const lines = [
    `# ${profile.name}`,
    "",
    `> ${seo.description}`,
    "",
    "## Who",
    `- Name: ${profile.name} (Aymane Fakihi)`,
    `- Role: ${profile.role}, 4th-year engineering student at EMSI Rabat (Computer Engineering & Networks), expected graduation 2027`,
    `- Location: ${profile.city}`,
    "- Status: seeking a PFA (end-of-year) internship in 2027; also open to freelance projects",
    "- Languages: Arabic (native), French (fluent), English (intermediate)",
    "- Core stack: Next.js, React, TypeScript, Node.js, PostgreSQL, Docker, AWS and Oracle Cloud; RAG and AI-powered applications",
    "- Certifications: 32, including Oracle Cloud Infrastructure Certified Architect Associate, Oracle Database Administration 2019 Certified Professional, AWS Cloud Practitioner Essentials, Harvard CS50x",
    "- PFA 2026: bilingual (French/Arabic) case and mail tracking platform for the Province of Sidi Kacem, secured with PostgreSQL Row Level Security",
    "",
    "## Links",
    `- Portfolio: ${siteUrl}`,
    `- About: ${siteUrl}/about`,
    `- Portfolio in French: ${siteUrl}/fr (About: ${siteUrl}/fr/about)`,
    `- LinkedIn: ${profile.linkedin}`,
    `- GitHub: ${profile.github}`,
    `- Resume (EN, PDF): ${siteUrl}${profile.resumePdf}`,
    `- Resume (FR, PDF): ${siteUrl}${profile.resumePdfFr}`,
    "",
    "## Projects",
    ...open.map((p) => `- [${p.title}](${siteUrl}/projects/${p.slug}): ${p.category}. ${p.bullets[0]}`),
    "",
  ];
  return new Response(lines.join("\n"), { headers: { "content-type": "text/plain; charset=utf-8", "cache-control": "public, max-age=3600" } });
}
