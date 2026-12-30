import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, ArrowUpRight, Github } from "lucide-react";
import { cases } from "@/lib/cases";
import { getContent, getLang } from "@/lib/content";
import { profile } from "@/lib/data";
import { siteUrl } from "@/lib/site";
import { langUrl, pageAlternates } from "@/lib/seo";
import JsonLd from "@/components/JsonLd";
import { projectJsonLd } from "@/lib/jsonld";
import LangToggle from "@/components/LangToggle";
import { imageSize, projectImage } from "@/lib/files";
import { techName } from "@/lib/techNames";

// NOTE: links use plain <a> (full page load) so the build animation restarts on every page.

type Params = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug } = await params;
  const c = getContent(await getLang());
  const p = c.projects.find((x) => x.slug === slug);
  if (!p || p.private) return {};
  const intro = cases[p.n][c.lang].intro;
  const img = projectImage(p.slug) || "/og.jpg";
  return {
    title: p.title,
    description: intro,
    alternates: pageAlternates(c.lang, `/projects/${p.slug}`),
    openGraph: { title: `${p.title} | ${profile.name}`, description: intro, type: "article", url: `${siteUrl}${langUrl(c.lang, `/projects/${p.slug}`)}`, authors: [profile.name], images: [{ url: img, alt: p.title }] },
    twitter: { card: "summary_large_image", title: `${p.title} | ${profile.name}`, description: intro, images: [img] },
  };
}

export default async function ProjectPage({ params }: Params) {
  const { slug } = await params;
  const c = getContent(await getLang());
  const i = c.projects.findIndex((x) => x.slug === slug);
  if (i < 0 || c.projects[i].private) notFound();
  const p = c.projects[i];
  const cs = cases[p.n][c.lang];
  const shot = projectImage(p.slug);
  const px = c.lang === "fr" ? "/fr" : "";
  const aboutLabel = c.lang === "fr" ? "À propos d'Aymane Fakihi" : "About Aymane Fakihi";
  const open = c.projects.filter((x) => !x.private);
  const oi = open.findIndex((x) => x.slug === slug);
  const prev = open[(oi - 1 + open.length) % open.length];
  const next = open[(oi + 1) % open.length];

  const section = (title: string, body: React.ReactNode, n: string) => (
    <section data-build="pop" data-label="section" className="card p-6 md:p-9">
      <p className="font-mono text-[0.75rem] uppercase tracking-[0.2em] text-accent">{n} — {title}</p>
      <div className="mt-4 text-[1.02rem] leading-relaxed text-zinc-300">{body}</div>
    </section>
  );

  return (
    <main id="main" className="mx-auto max-w-[980px] px-5 pb-40 pt-6 md:px-10">
      <JsonLd data={projectJsonLd(p, cs.intro, c.lang)} />
      <header className="flex items-center justify-between gap-3 py-3">
        <a href={px || "/"} className="flex items-center gap-2.5 rounded-lg font-mono text-sm font-semibold text-white outline-offset-4 focus-visible:outline-2 focus-visible:outline-white">
          <span className="grid h-8 w-8 place-items-center rounded-md bg-accent font-display text-base leading-none text-bg">AF</span>
          <span className="hidden sm:inline">{profile.name}</span>
        </a>
        <div className="flex items-center gap-2">
          <LangToggle lang={c.lang} />
          <a href={`${px}/#contact`} className="btn btn-primary btn-sm">{c.ui.nav.contact}</a>
        </div>
      </header>

      <a href={`${px}/#work`} data-build="pop" data-label="back" className="btn btn-ghost btn-sm mt-10">
        <ArrowLeft size={14} aria-hidden /> {c.ui.allProjects}
      </a>

      <p data-build="type" className="label mt-10">{String(i + 1).padStart(2, "0")} — {c.ui.caseStudy} · {p.category}</p>
      <h1 data-build="wipe" data-label="h1" className="mt-4 w-fit font-display text-[clamp(3rem,9vw,7.5rem)] uppercase leading-[0.9] tracking-tight text-white">
        {p.title}
      </h1>
      <p data-build="type" className="mt-8 max-w-3xl text-lg leading-relaxed text-zinc-200">{cs.intro}</p>
      <p data-build="type" className="mt-4 max-w-3xl text-sm text-zinc-400">
        {c.lang === "fr" ? "Étude de cas par" : "Case study by"} <a href={`${px}/about`} className="text-zinc-300 underline decoration-zinc-600 underline-offset-4 hover:text-white" aria-label={aboutLabel}>{profile.name}</a>, {c.role}, EMSI Rabat.
      </p>

      <div data-build="pop" data-label="links" className="mt-8 flex flex-wrap gap-3">
        {p.live && (
          <a href={p.live} target="_blank" rel="noopener noreferrer" className="btn btn-primary">
            {c.ui.visitLive} <ArrowUpRight size={16} aria-hidden />
          </a>
        )}
        {p.code && (
          <a href={p.code} target="_blank" rel="noopener noreferrer" className="btn btn-ghost">
            <Github size={16} aria-hidden /> {c.ui.sourceCode}
          </a>
        )}
      </div>

      {cs.facts && (
        <dl data-build="pop" data-label="facts" className="mt-10 grid gap-3 sm:grid-cols-3">
          {cs.facts.map((f) => (
            <div key={f.label} className="card flex flex-col-reverse justify-end gap-1 p-5">
              <dt className="text-sm leading-snug text-zinc-400">{f.label}</dt>
              <dd className="font-display text-4xl leading-none text-white">{f.value}</dd>
            </div>
          ))}
        </dl>
      )}

      {shot && (
        <figure data-build="pop" data-label="screenshot" className="card mt-12 overflow-hidden p-2">
          <Image src={shot} {...imageSize(shot)} alt={c.lang === "fr" ? `Capture d'écran de ${p.title}` : `${p.title} screenshot`} sizes="(min-width: 980px) 882px, 100vw" className="h-auto w-full rounded-xl" priority />
        </figure>
      )}

      <div className="mt-14 grid gap-4">
        {section(c.ui.problem, <p>{cs.problem}</p>, "01")}
        {section(
          c.ui.solution,
          typeof cs.solution === "string" ? (
            <p>{cs.solution}</p>
          ) : (
            <ul className="bullets space-y-3">
              {cs.solution.map((s) => (
                <li key={s.label}>
                  <strong className="font-semibold text-white">{s.label}: </strong>
                  {s.text}
                </li>
              ))}
            </ul>
          ),
          "02"
        )}
        {section(c.ui.results, <p>{cs.results}</p>, "03")}
        {cs.limits && section(c.ui.limits, <p>{cs.limits}</p>, "04")}
        <div data-build="pop" data-label="tech" className="card p-6 md:p-9">
          <p className="font-mono text-[0.75rem] uppercase tracking-[0.2em] text-accent">{c.ui.techUsed}</p>
          <div className="mt-4 flex flex-wrap gap-2">
            {p.tech.map((t) => (
              <span key={t} className="chip !px-3.5 !py-2 !text-xs">{techName(c.lang, t)}</span>
            ))}
          </div>
        </div>
      </div>

      <nav className="mt-14 grid gap-4 sm:grid-cols-2" aria-label={c.ui.paletteProjects}>
        {[
          { x: prev, label: c.ui.prevProject, Icon: ArrowLeft, right: false },
          { x: next, label: c.ui.nextProject, Icon: ArrowRight, right: true },
        ].map(({ x, label, Icon, right }) => (
          <a
            key={label}
            href={`${px}/projects/${x.slug}`}
            data-build="pop"
            data-label="nav"
            className={`card group flex items-center gap-4 p-5 outline-offset-4 focus-visible:outline-2 focus-visible:outline-white active:scale-[0.99] ${right ? "flex-row-reverse text-right" : ""}`}
          >
            <Icon size={18} className="shrink-0 text-zinc-400 transition-colors group-hover:text-accent" aria-hidden />
            <span className="min-w-0 flex-1">
              <span className="block font-mono text-[0.75rem] uppercase tracking-[0.2em] text-zinc-400">{label}</span>
              <span className="block truncate font-display text-2xl uppercase text-white">{x.title}</span>
            </span>
          </a>
        ))}
      </nav>
    </main>
  );
}
