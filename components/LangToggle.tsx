"use client";

/** EN / FR switch. Stores the choice in a cookie and opens the same page at its English (root) or French (/fr) URL. */
export default function LangToggle({ lang }: { lang: "en" | "fr" }) {
  const pick = (l: "en" | "fr") => {
    if (l === lang) return;
    document.cookie = `lang=${l}; path=/; max-age=31536000; samesite=lax`;
    // English lives at the root, French under /fr: go to the same page in the other language.
    const p = window.location.pathname.replace(/^\/(en|fr)(?=\/|$)/, "") || "/";
    const target = l === "fr" ? (p === "/" ? "/fr" : `/fr${p}`) : p;
    window.location.assign(target + window.location.search + window.location.hash);
  };

  return (
    <div className="mr-1 flex items-center rounded-lg border border-white/10 p-0.5 font-mono text-[0.75rem]" role="group" aria-label={lang === "fr" ? "Langue" : "Language"}>
      {(["en", "fr"] as const).map((l) => (
        <button
          key={l}
          type="button"
          onClick={() => pick(l)}
          aria-pressed={lang === l}
          lang={l}
          aria-label={l === "fr" ? "FR, français" : "EN, English"}
          className="rounded-md px-2.5 py-2 uppercase tracking-widest text-zinc-400 transition-colors hover:bg-white/10 hover:text-white active:scale-95 focus-visible:outline-2 focus-visible:outline-white aria-pressed:bg-accent aria-pressed:text-bg"
        >
          {l}
        </button>
      ))}
    </div>
  );
}
