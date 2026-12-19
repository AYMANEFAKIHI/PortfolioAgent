import { issuerBrand } from "@/lib/certificates";

/** Small issuer badge: brand colour dot + short name (full issuer in the tooltip). */
export default function IssuerChip({ issuer }: { issuer: string }) {
  const b = issuerBrand(issuer);
  return (
    <span title={issuer} className="inline-flex items-center gap-1.5 rounded-md border border-white/10 bg-white/5 px-2 py-0.5 font-mono text-[0.62rem] uppercase tracking-wider text-zinc-300">
      <span aria-hidden className="h-2 w-2 rounded-[3px]" style={{ background: b.color }} />
      {b.name}
    </span>
  );
}
