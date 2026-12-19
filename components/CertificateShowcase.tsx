"use client";

import { useState, type ComponentProps } from "react";
import { Award, ArrowUpRight } from "lucide-react";
import CertificateGallery from "./CertificateGallery";
import IssuerChip from "./IssuerChip";
import { CERT_CATS, type CertFile } from "@/lib/certificates";

type Labels = ComponentProps<typeof CertificateGallery>["labels"] & { certLabel: string; certFeatured: string };

/** Count header, featured certificates as cards, topic chips and the "view all" gallery. */
export default function CertificateShowcase({ files, featured, labels }: { files: CertFile[]; featured: string[]; labels: Labels }) {
  const [req, setReq] = useState<{ slug: string; n: number } | undefined>();
  const open = (slug: string) => setReq((r) => ({ slug, n: (r?.n ?? 0) + 1 }));
  const cards = featured.map((s) => files.find((f) => f.slug === s)).filter((f): f is CertFile => !!f);
  const catName: Record<string, string> = {
    cloud: labels.certCatCloud, data: labels.certCatData, software: labels.certCatSoftware,
    web: labels.certCatWeb, security: labels.certCatSecurity, skills: labels.certCatSkills,
  };

  return (
    <>
      <div className="flex items-center gap-4 border-b border-white/5 p-6">
        <span className="grid h-12 w-12 place-items-center rounded-xl bg-accent text-bg">
          <Award size={24} aria-hidden />
        </span>
        <div>
          <div className="font-display text-5xl leading-none text-white">{files.length}</div>
          <div className="mt-1 font-mono text-[0.68rem] uppercase tracking-[0.18em] text-zinc-400">{labels.certLabel}</div>
        </div>
      </div>

      <div className="p-4">
        <p className="px-2 pb-2 font-mono text-[0.62rem] uppercase tracking-[0.2em] text-zinc-500">{labels.certFeatured}</p>
        <ul className="grid gap-2">
          {cards.map((f) => (
            <li key={f.slug}>
              <button
                type="button"
                onClick={() => open(f.slug)}
                className="group flex w-full items-start justify-between gap-3 rounded-xl border border-white/10 bg-white/[0.03] p-4 text-left transition-colors hover:border-accent/60 hover:bg-accent/5 focus-visible:outline-2 focus-visible:outline-white"
              >
                <span className="min-w-0">
                  <IssuerChip issuer={f.issuer} />
                  <span className="mt-2 block text-[0.95rem] font-semibold leading-snug text-zinc-100">{f.title}</span>
                  <span className="mt-1 block font-mono text-[0.65rem] uppercase tracking-wider text-accent">{f.dateLabel}</span>
                </span>
                <ArrowUpRight size={16} className="mt-1 shrink-0 text-zinc-500 transition-colors group-hover:text-accent" aria-hidden />
              </button>
            </li>
          ))}
        </ul>
      </div>

      <div className="flex flex-wrap gap-1.5 border-t border-white/5 px-5 pb-1 pt-4">
        {CERT_CATS.map((cat) => {
          const list = files.filter((f) => f.cat === cat);
          if (!list.length) return null;
          return (
            <button key={cat} type="button" onClick={() => open(list[0].slug)} className="chip transition-colors hover:border-accent/60 hover:text-white">
              {catName[cat]} <span className="text-accent">{list.length}</span>
            </button>
          );
        })}
      </div>

      <div className="p-5">
        <CertificateGallery files={files} labels={labels} request={req} />
      </div>
    </>
  );
}
