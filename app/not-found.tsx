import LostLoader from "@/components/lost/LostLoader";
import { getContent, getLang } from "@/lib/content";

export default async function NotFound() {
  const lang = await getLang();
  const c = getContent(lang);
  const fr = lang === "fr";
  const home = fr ? "/fr" : "/";
  return (
    <main id="main" className="mx-auto flex min-h-svh max-w-[980px] flex-col justify-center px-5 py-24 md:px-10">
      <p data-build="type" className="label">404</p>
      <h1 data-build="wipe" data-label="h1" className="metal mt-4 w-fit font-display text-[clamp(6rem,26vw,22rem)] uppercase leading-[0.86]">404</h1>
      <h2 data-build="type" className="mt-6 font-display text-4xl uppercase text-white">{c.ui.notFoundTitle}</h2>
      <p data-build="type" className="mt-3 max-w-md text-zinc-400">{c.ui.notFoundText}</p>
      <a href={home} data-build="pop" className="btn btn-primary mt-8 w-fit">{c.ui.notFoundBack}</a>
      <LostLoader
        home={home}
        words={{ eyebrow: fr ? "Erreur 404" : "Error 404", title: c.ui.notFoundTitle, text: c.ui.notFoundText, cta: c.ui.notFoundBack }}
        soundOn={fr ? "Activer le son" : "Turn sound on"}
        soundOff={fr ? "Couper le son" : "Turn sound off"}
        hint={fr ? "attrapez les chiffres · secouez la fenêtre" : "grab the numbers · shake the window"}
      />
    </main>
  );
}
