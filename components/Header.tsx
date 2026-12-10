"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { NAV } from "@/lib/content";
import { scrollToId } from "./SmoothScroll";

export default function Header() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("home");

  useEffect(() => {
    const ids = NAV.map((n) => n.id);
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => e.isIntersecting && setActive(e.target.id));
      },
      { rootMargin: "-45% 0px -50% 0px" }
    );
    ids.forEach((id) => {
      const el = document.getElementById(id);
      if (el) io.observe(el);
    });
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    document.documentElement.style.overflow = open ? "hidden" : "";
    if (open) window.__lenis?.stop();
    else window.__lenis?.start();
  }, [open]);

  const go = (id: string) => {
    setOpen(false);
    requestAnimationFrame(() => scrollToId(id));
  };

  return (
    <>
      <header className="site-header">
        <div className="wrap flex h-full items-center justify-between px-[var(--gutter)]">
          <a href="#home" className="flex items-center gap-3" aria-label="The BSM home">
            <span className="text-[28px] font-thin tracking-[0.04em] leading-none">THE BSM</span>
            <Image src="/img/logo.png" alt="The Bangalore School of Music crest" width={44} height={44} priority className="h-11 w-11" />
          </a>
          <nav className="hidden items-center gap-[clamp(18px,2.6vw,40px)] lg:flex" aria-label="Main">
            {NAV.map((n) => (
              <a key={n.id} href={`#${n.id}`} className={`nav-link ${active === n.id ? "active" : ""}`}>
                {n.label}
              </a>
            ))}
          </nav>
          <button
            className="relative z-[60] flex h-11 w-11 flex-col items-center justify-center gap-[6px] lg:hidden"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            onClick={() => setOpen((o) => !o)}
          >
            <span className={`h-px w-6 bg-white transition-transform duration-500 ${open ? "translate-y-[3.5px] rotate-45" : ""}`} />
            <span className={`h-px w-6 bg-white transition-transform duration-500 ${open ? "-translate-y-[3.5px] -rotate-45" : ""}`} />
          </button>
        </div>
      </header>

      <div
        className={`fixed inset-0 z-40 flex flex-col justify-center gap-2 bg-[var(--navy-deep)] px-[var(--gutter)] text-white transition-[opacity,visibility] duration-500 lg:hidden ${
          open ? "visible opacity-100" : "invisible pointer-events-none opacity-0"
        }`}
        aria-hidden={!open}
      >
        {NAV.map((n, i) => (
          <button
            key={n.id}
            onClick={() => go(n.id)}
            tabIndex={open ? 0 : -1}
            className="text-left text-[clamp(2rem,9vw,3rem)] font-thin tracking-[0.06em] transition-all duration-700"
            style={{ transform: open ? "none" : "translateY(20px)", opacity: open ? 1 : 0, transitionDelay: `${open ? 80 + i * 50 : 0}ms` }}
          >
            {n.label}
          </button>
        ))}
      </div>
    </>
  );
}
