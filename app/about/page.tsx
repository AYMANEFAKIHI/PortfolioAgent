import type { Metadata } from "next";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import JsonLd from "@/components/JsonLd";
import LangToggle from "@/components/LangToggle";
import { getContent, getLang, type Lang } from "@/lib/content";
import { profile } from "@/lib/data";
import { langUrl, pageAlternates } from "@/lib/seo";
import { siteUrl } from "@/lib/site";

const T = {
  en: {
    metaTitle: "About Aymane Fakihi | Software & Cloud Engineering Student, EMSI Rabat",
    h1: "About Aymane Fakihi",
    desc: "Aymane Fakihi is a 4th-year Software & Cloud Engineering student at EMSI Rabat, Morocco, seeking a PFA internship in 2027. Background, experience, education, skills and working principles.",
    home: "Back to portfolio",
    glance: "At a glance",
    location: "Location",
    school: "School",
    languages: "Languages",
    status: "Status",
    focus: "Core stack",
    experience: "Experience",
    education: "Education",
    skills: "Skills",
    principles: "Working principles",
    links: "Elsewhere",
    resume: "Resume (PDF)",
    contact: "Get in touch",
    projects: "See my work",
  },
  fr: {
    metaTitle: "À propos d'Aymane Fakihi | Étudiant ingénieur logiciel & cloud, EMSI Rabat",
    h1: "À propos d'Aymane Fakihi",
    desc: "Aymane Fakihi est étudiant en 4e année d'ingénierie logicielle & cloud à l'EMSI Rabat, au Maroc, à la recherche d'un stage PFA en 2027. Parcours, expérience, formation, compétences et principes de travail.",
    home: "Retour au portfolio",
    glance: "En bref",
    location: "Localisation",
    school: "École",
    languages: "Langues",
    status: "Statut",
    focus: "Stack principale",
    experience: "Expérience",
    education: "Formation",
    skills: "Compétences",
    principles: "Principes de travail",
    links: "Ailleurs sur le web",
    resume: "CV (PDF)",
    contact: "Me contacter",
    projects: "Voir mes projets",
  },
} as const;

export async function generateMetadata(): Promise<Metadata> {
  const lang = await getLang();
  const t = T[lang];
  const url = `${siteUrl}${langUrl(lang, "/about")}`;
  return {
    title: { absolute: t.metaTitle },
    description: t.desc,
    alternates: pageAlternates(lang, "/about"),
    openGraph: {
      type: "website",
      url,
      title: t.metaTitle,
      description: t.desc,
      siteName: profile.name,
      locale: lang === "fr" ? "fr_FR" : "en_US",
      alternateLocale: lang === "fr" ? ["en_US"] : ["fr_FR"],
      images: [{ url: "/og.jpg", width: 1200, height: 630, alt: `${profile.name} — ${profile.role}` }],
    },
    twitter: { card: "summary_large_image", title: t.metaTitle, description: t.desc, images: ["/og.jpg"] },
  };
}

const kicker = "font-mono text-[0.7rem] uppercase tracking-[0.2em] text-accent";

export default async function AboutPage() {
  const lang: Lang = await getLang();
  const c = getContent(lang);
  const t = T[lang];
  const px = lang === "fr" ? "/fr" : "";
  const home = px || "/";
  const url = `${siteUrl}${langUrl(lang, "/about")}`;
  const school = c.education[0];
  // The TIPE preparatory-class project is left out of this page on purpose.
  const experience = c.experience.filter((e) => !/TIPE/i.test(e.org));
  const facts: [string, string][] = [
    [t.location, c.city],
    [t.school, `${school.title}, ${school.detail}${school.note ? ` (${school.note})` : ""}`],
    [t.focus, "Next.js · Node.js · PostgreSQL · OCI · AWS"],
    [t.languages, c.languages.map((l) => `${l.name} (${l.level})`).join(", ")],
    [t.status, c.status],
  ];

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "AboutPage",
    "@id": `${url}#about`,
    url,
    name: t.metaTitle,
    description: t.desc,
    inLanguage: lang,
    isPartOf: { "@id": `${siteUrl}/#website` },
    about: { "@id": `${siteUrl}/#person` },
    mainEntity: { "@id": `${siteUrl}/#person` },
  };

  return (
    <main id="main" className="mx-auto max-w-[980px] px-5 pb-32 pt-6 md:px-10">
      <JsonLd data={jsonLd} />
      <header className="flex items-center justify-between gap-3 py-3">
        <a href={home} className="flex items-center gap-2.5 rounded-lg font-mono text-sm font-semibold text-white outline-offset-4 focus-visible:outline-2 focus-visible:outline-white">
          <span className="grid h-8 w-8 place-items-center rounded-md bg-accent font-display text-base leading-none text-bg">AF</span>
          <span className="hidden sm:inline">{profile.name}</span>
        </a>
        <div className="flex items-center gap-2">
          <LangToggle />
          <a href={`${px}/#contact`} className="btn btn-primary btn-sm">{c.ui.nav.contact}</a>
        </div>
      </header>

      <a href={home} className="btn btn-ghost btn-sm mt-10">
        <ArrowLeft size={14} aria-hidden /> {t.home}
      </a>

      <p className="label mt-10">{c.role} · {c.city}</p>
      <h1 className="mt-4 w-fit font-display text-[clamp(3rem,9vw,7.5rem)] uppercase leading-[0.9] tracking-tight text-white">{t.h1}</h1>
      <p className="mt-8 max-w-3xl text-lg leading-relaxed text-zinc-200">{c.bio[0]}</p>

      <div className="mt-12 space-y-5 text-[1.02rem] leading-relaxed text-zinc-300">
        {c.about.map((p) => (
          <p key={p.slice(0, 24)}>{p}</p>
        ))}
      </div>

      <div className="mt-14 grid gap-4">
        <section className="card p-6 md:p-9">
          <p className={kicker}>{t.glance}</p>
          <dl className="mt-4 grid gap-x-8 gap-y-4 text-[1.02rem] leading-relaxed sm:grid-cols-[10rem_1fr]">
            {facts.map(([k, v]) => (
              <div key={k} className="contents">
                <dt className="font-mono text-xs uppercase tracking-[0.18em] text-zinc-500">{k}</dt>
                <dd className="text-zinc-200">{v}</dd>
              </div>
            ))}
          </dl>
        </section>

        <section className="card p-6 md:p-9">
          <p className={kicker}>{t.experience}</p>
          <div className="mt-4 space-y-8">
            {experience.map((e) => (
              <article key={`${e.org}-${e.dates}`}>
                <h2 className="font-display text-2xl uppercase leading-tight text-white">{e.role}</h2>
                <p className="mt-1 font-mono text-xs uppercase tracking-[0.16em] text-zinc-500">{e.org} · {e.place} · {e.dates}</p>
                <ul className="bullets mt-3 space-y-2 text-[1.02rem] leading-relaxed text-zinc-300">
                  {e.bullets.map((b) => (
                    <li key={b.slice(0, 30)}>{b}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </section>

        <section className="card p-6 md:p-9">
          <p className={kicker}>{t.education}</p>
          <ul className="mt-4 space-y-4">
            {c.education.map((e) => (
              <li key={`${e.title}-${e.dates}`} className="text-[1.02rem] leading-relaxed">
                <span className="font-semibold text-white">{e.title}</span>
                <span className="text-zinc-300"> · {e.detail}</span>
                <span className="block font-mono text-xs uppercase tracking-[0.16em] text-zinc-500">{e.dates}{e.note ? ` · ${e.note}` : ""}</span>
              </li>
            ))}
          </ul>
        </section>

        <section className="card p-6 md:p-9">
          <p className={kicker}>{t.skills}</p>
          <div className="mt-4 grid gap-5 sm:grid-cols-2">
            {c.skillGroups.map((g) => (
              <div key={g.title}>
                <h2 className="font-mono text-[0.7rem] uppercase tracking-[0.2em] text-zinc-400">{g.title}</h2>
                <div className="mt-2 flex flex-wrap gap-1.5">
                  {g.items.map((i) => (
                    <span key={i} className="chip">{i}</span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="card p-6 md:p-9">
          <p className={kicker}>{t.principles}</p>
          <ol className="mt-4 space-y-3 text-[1.02rem] leading-relaxed text-zinc-300">
            {c.principles.map((p, i) => (
              <li key={p}>
                <span className="mr-3 font-display text-xl text-zinc-500">0{i + 1}</span>
                {p}
              </li>
            ))}
          </ol>
        </section>
      </div>

      <div className="mt-10 flex flex-wrap gap-3">
        <a href={`${px}/#work`} className="btn btn-primary">{t.projects} <ArrowUpRight size={16} aria-hidden /></a>
        <a href={lang === "fr" ? profile.resumePdfFr : profile.resumePdf} target="_blank" rel="noopener noreferrer" className="btn btn-ghost">{t.resume} <ArrowUpRight size={16} aria-hidden /></a>
        <a href={profile.linkedin} target="_blank" rel="noopener noreferrer me" className="btn btn-ghost">LinkedIn <ArrowUpRight size={16} aria-hidden /></a>
        <a href={profile.github} target="_blank" rel="noopener noreferrer me" className="btn btn-ghost">GitHub <ArrowUpRight size={16} aria-hidden /></a>
        <a href={`${px}/#contact`} className="btn btn-ghost">{t.contact}</a>
      </div>
    </main>
  );
}
