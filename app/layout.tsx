import type { Metadata, Viewport } from "next";
import { Anton, Geist, Geist_Mono, Caveat_Brush } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import BuildEngine from "@/components/BuildEngine";
import DotIntro from "@/components/DotIntro";
import { RobotHead } from "@/components/RobotHead";
import { getContent, getLang } from "@/lib/content";
import { profile, seo } from "@/lib/data";
import { siteUrl } from "@/lib/site";
import { getPath, langUrl, pageAlternates } from "@/lib/seo";
import JsonLd from "@/components/JsonLd";
import { homeJsonLd } from "@/lib/jsonld";
import CommandPalette from "@/components/CommandPalette";
import { getPaletteItems } from "@/lib/palette";
import "./globals.css";

const anton = Anton({ subsets: ["latin"], weight: "400", variable: "--font-anton", display: "swap" });
const geist = Geist({ subsets: ["latin"], variable: "--font-geist", display: "swap" });
const geistMono = Geist_Mono({ subsets: ["latin"], variable: "--font-geist-mono", display: "swap" });
const caveat = Caveat_Brush({ subsets: ["latin"], weight: "400", variable: "--font-caveat", display: "swap" });


export async function generateMetadata(): Promise<Metadata> {
  const lang = await getLang();
  const description = getContent(lang).description;
  const homeTitle = lang === "fr" ? "Aymane Fakihi | Étudiant en ingénierie logicielle & cloud, PFA 2027" : seo.title;
  const path = await getPath();
  const pageUrl = `${siteUrl}${langUrl(lang, path) === "/" ? "" : langUrl(lang, path)}`;
  return {
    metadataBase: new URL(siteUrl),
    title: { default: homeTitle, template: `%s | ${profile.name}` },
    description,
    keywords: seo.keywords,
    applicationName: `${profile.name} — Portfolio`,
    authors: [{ name: profile.name, url: siteUrl }],
    creator: profile.name,
    publisher: profile.name,
    category: "technology",
    alternates: pageAlternates(lang, path),
    robots: { index: true, follow: true, googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1, "max-video-preview": -1 } },
    // Add the token Google Search Console / Bing Webmaster give you, via Vercel env vars (optional).
    verification: { google: process.env.NEXT_PUBLIC_GOOGLE_VERIFICATION, other: process.env.NEXT_PUBLIC_BING_VERIFICATION ? { "msvalidate.01": process.env.NEXT_PUBLIC_BING_VERIFICATION } : undefined },
    openGraph: {
      type: "website",
      url: pageUrl,
      title: homeTitle,
      description,
      siteName: profile.name,
      locale: lang === "fr" ? "fr_FR" : "en_US",
      alternateLocale: lang === "fr" ? ["en_US"] : ["fr_FR"],
      images: [{ url: "/og.jpg", width: 1200, height: 630, alt: `${profile.name} — ${profile.role}` }],
    },
    twitter: { card: "summary_large_image", title: homeTitle, description, images: ["/og.jpg"] },
  };
}

export const viewport: Viewport = {
  themeColor: "#09090b",
  width: "device-width",
  initialScale: 1,
};

// Runs before first paint: decides whether the cursors build the page, so nothing flashes.
// Auto mode (no saved choice): the agents build the page once per session, on the home page, on desktop. Case studies, repeat visits and phones show the page straight away.
// ?agents=on forces it (even with reduced motion), ?agents=off disables it, otherwise the saved choice / OS setting decides.
// Dot-portrait intro: once per browser session (skipped on tour/agent reloads and with reduced motion). ?intro=on forces it, ?intro=off disables it.
const headScript = `(function(){try{var d=document.documentElement,m=/[?&]agents=(on|off)/.exec(location.search),ls=null;try{ls=localStorage.getItem('agents')}catch(e){}
var rm=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;
var on=m?m[1]==='on':(ls?ls==='on':!rm);
if(on&&!m&&!ls){var bt=null,tr=null;try{bt=sessionStorage.getItem('built');tr=sessionStorage.getItem('tour')}catch(e){}var small=window.matchMedia&&matchMedia('(max-width: 640px)').matches;if(!tr&&(!(location.pathname==='/'||location.pathname==='/fr'||location.pathname==='/fr/')||bt||small)){on=false}else if(!tr){try{sessionStorage.setItem('built','1')}catch(e){}}}
if(on){d.classList.add('build-mode');setTimeout(function(){if(!window.__af){d.classList.remove('build-mode')}},9000)}
d.setAttribute('data-agents',on?'on':'off');
var mi=/[?&]intro=(on|off)/.exec(location.search),seen=null,tour=null;try{seen=sessionStorage.getItem('intro');tour=sessionStorage.getItem('tour')}catch(e){}
var intro=mi?mi[1]==='on':(!seen&&!tour&&!rm);
if(intro){d.classList.add('intro');setTimeout(function(){if(!window.__introMounted&&d.classList.contains('intro')){d.classList.remove('intro');window.dispatchEvent(new Event('intro-done'))}},12000)}
try{if(sessionStorage.getItem('tour')==='1'){history.scrollRestoration='manual'}}catch(e){}
}catch(e){}})();`;

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const lang = await getLang();
  const c = getContent(lang);
  return (
    <html
      lang={lang}
      suppressHydrationWarning
      className={`${anton.variable} ${geist.variable} ${geistMono.variable} ${caveat.variable}`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: headScript }} />
        <JsonLd data={homeJsonLd(lang)} />
      </head>
      <body>
        <a href="#main" className="skip-link">{c.ui.skip}</a>
        <div id="boot" className="boot" aria-hidden="true">
          <div className="boot-inner">
            <RobotHead className="boot-bot" color="#ff3b2f" />
            <div>{lang === "fr" ? "démarrage des agents" : "spawning build agents"}</div>
            <div className="boot-bar"><i /></div>
            <div style={{ color: "#52525b" }}>{lang === "fr" ? "construction du portfolio" : "building portfolio"}</div>
          </div>
        </div>
        <DotIntro lang={lang} word={lang === "fr" ? "DÉVELOPPEUR" : "DEVELOPER"} />
        {children}
        <BuildEngine />
        <CommandPalette
          lang={lang}
          items={getPaletteItems(lang)}
          labels={{ placeholder: c.ui.palettePlaceholder, none: c.ui.paletteNone, sections: c.ui.paletteSections, projects: c.ui.paletteProjects, certs: c.ui.paletteCerts, actions: c.ui.paletteActions, hint: c.ui.paletteHint }}
        />
        <Analytics />
      </body>
    </html>
  );
}
