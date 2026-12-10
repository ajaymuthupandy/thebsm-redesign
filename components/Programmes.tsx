"use client";

import Image from "next/image";
import { useState } from "react";
import { PROGRAMMES } from "@/lib/content";

export default function Programmes() {
  const [open, setOpen] = useState<number | null>(null);

  return (
    <section id="programmes" className="frame bg-[var(--mist)]">
      <div className="wrap grid h-full min-h-0 grid-rows-[auto_1fr] gap-[var(--gap)]">
        <div className="reveal flex flex-wrap items-end justify-between gap-3">
          <h2 className="title text-[var(--navy)]">Programmes</h2>
          <p className="lead max-w-[520px] text-[var(--ink)]/70">Six departments. Hover or tap a card to meet its head.</p>
        </div>

        <div className="grid min-h-0 grid-cols-1 gap-[var(--gap)] sm:grid-cols-2 lg:grid-cols-3 lg:grid-rows-2">
          {PROGRAMMES.map((p, k) => (
            <div
              key={p.name}
              className={`prog-card group relative min-h-[260px] cursor-pointer overflow-hidden rounded-[20px] bg-[var(--navy)] lg:min-h-0 ${open === k ? "is-open" : ""}`}
              onClick={() => setOpen((o) => (o === k ? null : k))}
              onKeyDown={(e) => (e.key === "Enter" || e.key === " ") && setOpen((o) => (o === k ? null : k))}
              role="button"
              tabIndex={0}
              aria-expanded={open === k}
              aria-label={`${p.name}: meet the head of department`}
            >
              <div className="prog-zoom absolute inset-0">
                <Image src={p.img} alt={p.name} fill sizes="(min-width:1024px) 34vw, (min-width:640px) 50vw, 100vw" className="prog-img object-cover" />
              </div>
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[rgba(6,44,85,0.88)] via-[rgba(6,44,85,0.15)] to-transparent" />

              <div className="prog-front absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 p-5 text-white">
                <div>
                  <h3 className="text-[clamp(1.3rem,1.7vw,1.7rem)] font-thin tracking-[0.06em]">{p.name}</h3>
                  <p className="text-sm text-white/75">{p.line}</p>
                </div>
                <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full border border-white/50 text-xl leading-none">+</span>
              </div>

              <div className="prog-panel absolute inset-x-0 bottom-0 flex items-center gap-4 bg-[var(--navy)] p-5 text-white">
                <div className="relative h-[clamp(64px,8vh,92px)] w-[clamp(64px,8vh,92px)] shrink-0 overflow-hidden rounded-full ring-2 ring-[var(--sky)]/60">
                  <Image src={p.hodImg} alt={p.hod} fill sizes="96px" className="object-cover" />
                </div>
                <div className="flex min-w-0 flex-col gap-1.5">
                  <p className="caps text-[var(--sky)]">{p.name}</p>
                  <p className="text-[clamp(1.15rem,1.5vw,1.5rem)] leading-tight font-thin tracking-[0.04em]">{p.hod}</p>
                  <p className="text-xs tracking-[0.1em] text-white/60 uppercase">Head of Department</p>
                  <div className="flex flex-wrap gap-1.5 pt-1">
                    {p.tags.map((t) => (
                      <span key={t} className="rounded-full bg-white/12 px-2.5 py-0.5 text-xs text-white/85">{t}</span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
