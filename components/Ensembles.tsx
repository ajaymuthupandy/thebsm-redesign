"use client";

import Image from "next/image";
import { useState } from "react";
import { ENSEMBLES } from "@/lib/content";

export default function Ensembles() {
  const [open, setOpen] = useState(0);

  return (
    <section id="ensembles" className="frame bg-white">
      <div className="wrap grid h-full min-h-0 grid-rows-[auto_1fr] gap-[var(--gap)]">
        <div className="reveal flex flex-wrap items-end justify-between gap-3">
          <h2 className="title text-[var(--navy)]">Chamber Groups</h2>
          <p className="lead max-w-[520px] text-[var(--ink)]/70">Three ensembles, rehearsing every week for the love of music.</p>
        </div>
        <div className="panels min-h-0">
          {ENSEMBLES.map((e, k) => (
            <div
              key={e.name}
              className={`panel ens-panel ${open === k ? "open" : ""}`}
              onMouseEnter={() => setOpen(k)}
              onClick={() => setOpen(k)}
              onFocus={() => setOpen(k)}
              tabIndex={0}
              role="button"
              aria-expanded={open === k}
              aria-label={e.name}
            >
              <Image src={e.img} alt={e.name} fill sizes="(min-width:1024px) 90vw, 100vw" className="object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-[rgba(6,44,85,0.9)] via-[rgba(6,44,85,0.2)] to-transparent" />
              <div className="absolute inset-x-0 bottom-0 p-[clamp(18px,2vw,32px)] text-white">
                <h3 className="text-[clamp(1.3rem,2vw,2.1rem)] font-thin tracking-[0.06em] leading-tight">{e.name}</h3>
                <p className="panel-copy mt-1 max-w-[460px] text-white/80">{e.line}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
