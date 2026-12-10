"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { useGSAP } from "@gsap/react";
import { CONTACT } from "@/lib/content";
import { scrollToId } from "./SmoothScroll";

const SLIDES = [
  { src: "/img/chamber.webp", alt: "BSM Chamber Orchestra" },
  { src: "/img/h6.webp", alt: "In concert" },
  { src: "/img/youth.webp", alt: "BSM Youth Orchestra" },
  { src: "/img/h2.webp", alt: "Choral evening" },
  { src: "/img/star.webp", alt: "Star Strings" },
  { src: "/img/h12.webp", alt: "Student recital" },
  { src: "/img/h8.webp", alt: "On stage" },
  { src: "/img/h13.webp", alt: "Young musicians" },
];
const N = SLIDES.length;
const STAFF = 5;
const WHITE_SEMI = [0, 2, 4, 5, 7, 9, 11];
const BLACK_AFTER = [0, 1, 3, 4, 5]; // black key after these white keys in each octave
const BLACK_SEMI = [1, 3, 6, 8, 10];

/* ---------- soft piano tone, only on click ---------- */
let ctx: AudioContext | null = null;
function playNote(semi: number) {
  try {
    ctx ??= new AudioContext();
    const f = 261.63 * Math.pow(2, semi / 12);
    const t = ctx.currentTime;
    const gain = ctx.createGain();
    gain.gain.setValueAtTime(0.0001, t);
    gain.gain.exponentialRampToValueAtTime(0.16, t + 0.01);
    gain.gain.exponentialRampToValueAtTime(0.0001, t + 1.6);
    gain.connect(ctx.destination);
    [1, 2, 3].forEach((h, k) => {
      const o = ctx!.createOscillator();
      const g = ctx!.createGain();
      o.type = k === 0 ? "triangle" : "sine";
      o.frequency.value = f * h;
      g.gain.value = [1, 0.35, 0.12][k];
      o.connect(g).connect(gain);
      o.start(t);
      o.stop(t + 1.7);
    });
  } catch {}
}

/* ---------- five staff lines the pointer can pluck; the loop sleeps when still ---------- */
function Staff({ host }: { host: React.RefObject<HTMLElement | null> }) {
  const svg = useRef<SVGSVGElement>(null);
  const paths = useRef<(SVGPathElement | null)[]>([]);

  useEffect(() => {
    const el = host.current;
    const s = svg.current;
    if (!el || !s) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const touch = window.matchMedia("(hover: none)").matches;
    let W = 0, H = 0, gap = 0, top = 0;
    const lines = Array.from({ length: STAFF }, () => ({ d: 0, v: 0, x: 0.5, held: false }));
    const y = (k: number) => top + k * gap;
    const draw = () =>
      lines.forEach((l, k) => {
        const p = paths.current[k];
        if (!p) return;
        p.setAttribute("d", `M0 ${y(k)} Q ${l.x * W} ${y(k) + l.d * 2} ${W} ${y(k)}`);
        p.style.opacity = String(0.18 + Math.min(Math.abs(l.d) / 24, 1) * 0.55);
      });
    const measure = () => {
      const r = el.getBoundingClientRect();
      W = r.width; H = r.height;
      gap = Math.max(18, Math.min(30, H * 0.04));
      top = H * 0.38 - gap * 2;
      s.setAttribute("viewBox", `0 0 ${W} ${H}`);
      draw();
    };

    let raf = 0;
    const loop = () => {
      let busy = false;
      lines.forEach((l) => {
        if (l.held) { busy = true; return; }
        l.v += -0.16 * l.d - 0.05 * l.v;
        l.d += l.v;
        if (Math.abs(l.d) < 0.02 && Math.abs(l.v) < 0.02) { l.d = 0; l.v = 0; } else busy = true;
      });
      draw();
      raf = busy ? requestAnimationFrame(loop) : 0;
    };
    const wake = () => { if (!raf) raf = requestAnimationFrame(loop); };

    let lastY = -1;
    const onMove = (e: PointerEvent) => {
      const r = el.getBoundingClientRect();
      const px = e.clientX - r.left, py = e.clientY - r.top;
      lines.forEach((l, k) => {
        const ly = y(k);
        const crossed = lastY >= 0 && (lastY - ly) * (py - ly) <= 0;
        if (Math.abs(py - ly) < 24 && (l.held || crossed)) {
          l.held = true;
          l.x = Math.min(0.92, Math.max(0.08, px / W));
          l.d = Math.max(-20, Math.min(20, (py - ly) * 0.9));
          l.v = 0;
          wake();
        } else if (l.held) {
          l.held = false;
          wake();
        }
      });
      lastY = py;
    };
    const onLeave = () => { lines.forEach((l) => (l.held = false)); lastY = -1; wake(); };

    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    if (!reduce && !touch) {
      el.addEventListener("pointermove", onMove, { passive: true });
      el.addEventListener("pointerleave", onLeave);
    }
    return () => {
      ro.disconnect();
      cancelAnimationFrame(raf);
      el.removeEventListener("pointermove", onMove);
      el.removeEventListener("pointerleave", onLeave);
    };
  }, [host]);

  return (
    <svg ref={svg} className="staff pointer-events-none absolute inset-0 h-full w-full" preserveAspectRatio="none" aria-hidden>
      {Array.from({ length: STAFF }).map((_, k) => (
        <path key={k} ref={(p) => { paths.current[k] = p; }} d="M0 0" fill="none" stroke="#abc5de" strokeWidth="1" vectorEffect="non-scaling-stroke" opacity="0.18" />
      ))}
    </svg>
  );
}

export default function Hero() {
  const [count, setCount] = useState(14);
  const [key, setKey] = useState(0);
  const [black, setBlack] = useState<number | null>(null);
  const root = useRef<HTMLElement>(null);
  const interacted = useRef(false);
  const handedOff = useRef(false);

  useEffect(() => {
    const mq = window.matchMedia("(max-width: 767px)");
    const set = () => setCount(mq.matches ? 7 : 14);
    set();
    mq.addEventListener("change", set);
    const stop = () => (interacted.current = true);
    window.addEventListener("wheel", stop, { passive: true });
    window.addEventListener("touchstart", stop, { passive: true });
    window.addEventListener("keydown", stop);
    return () => {
      mq.removeEventListener("change", set);
      window.removeEventListener("wheel", stop);
      window.removeEventListener("touchstart", stop);
      window.removeEventListener("keydown", stop);
    };
  }, []);

  // the keyboard plays itself left to right; after the last key, glide to the next section (once)
  useEffect(() => {
    const t = setTimeout(() => {
      if (key === count - 1 && !handedOff.current) {
        handedOff.current = true;
        const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        if (!interacted.current && !reduce && window.scrollY < 10) scrollToId("about", 1.8);
      }
      setKey((k) => (k + 1) % count);
    }, key === 0 ? 3200 : 1900);
    return () => clearTimeout(t);
  }, [key, count]);

  const press = useCallback((k: number, sound = false) => {
    interacted.current = true;
    setKey(k);
    if (sound) playNote(WHITE_SEMI[k % 7] + 12 * Math.floor(k / 7));
  }, []);

  useGSAP(
    () => {
      const tl = gsap.timeline({ defaults: { ease: "expo.out" } });
      tl.from(".staff path", { opacity: 0, scaleX: 0, transformOrigin: "left center", duration: 1.6, stagger: 0.08 })
        .from(".hw", { yPercent: 110, duration: 1.2, stagger: 0.05 }, 0.2)
        .from(".hfade", { y: 20, opacity: 0, duration: 1, stagger: 0.08 }, 0.6)
        .from(".hphoto", { clipPath: "inset(0% 0% 0% 100% round 24px)", duration: 1.6, ease: "expo.inOut", clearProps: "clipPath" }, 0.1)
        .from(".key-w, .key-b", { yPercent: 100, duration: 0.9, stagger: 0.025, ease: "back.out(1.6)", clearProps: "transform" }, 0.5);
    },
    { scope: root }
  );

  const slide = key % N;
  const lines = [["The", "Bangalore"], ["School", "of", "Music"], ["&", "Fine", "Arts"]];
  const octaves = count / 7;

  return (
    <section id="home" ref={root} className="frame relative bg-[var(--navy-deep)] !pb-0 text-white">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_20%_40%,#0c4c8c_0%,transparent_60%)] opacity-60" aria-hidden />
      <Staff host={root} />

      <div className="wrap relative z-10 grid h-full min-h-0 grid-rows-[1fr_auto]">
        <div className="grid min-h-0 grid-cols-1 gap-[clamp(18px,3vw,44px)] pb-[clamp(16px,2.6vh,28px)] lg:grid-cols-[0.82fr_1.18fr]">
          <div className="relative z-20 flex min-w-0 flex-col justify-center gap-[clamp(12px,2vh,22px)] max-lg:order-2">
            <h1 className="display text-[clamp(2.3rem,4.3vw,4.6rem)]" aria-label="The Bangalore School of Music & Fine Arts">
              {lines.map((ln, r) => (
                <span key={r} className="block whitespace-nowrap" aria-hidden>
                  {ln.map((w, k) => (
                    <span key={k} className="inline-block overflow-hidden pb-[0.08em] align-bottom">
                      <span className="hw inline-block">{w}{k < ln.length - 1 ? " " : ""}</span>
                    </span>
                  ))}
                </span>
              ))}
            </h1>
            <p className="hfade text-[clamp(1.05rem,1.5vw,1.45rem)] font-thin tracking-[0.14em] text-[var(--sky)]">
              Building Bridges. Crossing Oceans.
            </p>
            <div className="hfade flex flex-wrap gap-3">
              <a href={CONTACT.form} target="_blank" rel="noopener noreferrer" className="btn btn-solid">
                Apply Now <span className="arrow">→</span>
              </a>
              <a href="#programmes" className="btn btn-ghost">Explore Programmes</a>
            </div>
            <div className="hfade flex items-center gap-x-[clamp(10px,1.6vw,20px)] text-[clamp(11px,1vw,14px)] tracking-[0.12em] text-white/70 uppercase">
              <span><b className="mr-1.5 text-xl font-thin text-white">1987</b>Founded</span>
              <span className="h-5 w-px bg-white/25" />
              <span><b className="mr-1.5 text-xl font-thin text-white">6</b>Departments</span>
              <span className="h-5 w-px bg-white/25" />
              <span><b className="mr-1.5 text-xl font-thin text-white">3</b>Orchestras</span>
            </div>
          </div>

          {/* photo stage: changes with every key */}
          <div className="hphoto relative min-h-[240px] overflow-hidden rounded-[24px] bg-[var(--navy)] shadow-[0_40px_80px_-40px_rgba(0,0,0,0.8)] max-lg:order-1 lg:min-h-0">
            {SLIDES.map((s, k) => (
              <div
                key={s.src}
                className="absolute inset-0 transition-[opacity,transform] duration-[1400ms] ease-[cubic-bezier(0.22,1,0.36,1)]"
                style={{ opacity: k === slide ? 1 : 0, transform: k === slide ? "scale(1)" : "scale(1.06)" }}
                aria-hidden={k !== slide}
              >
                <Image src={s.src} alt={s.alt} fill sizes="(min-width:1024px) 85vw, 150vw" priority={k < 2} className="object-cover" />
              </div>
            ))}
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[rgba(6,44,85,0.55)] via-transparent to-transparent" />
            <p key={slide} className="hcap absolute bottom-4 left-4 rounded-full bg-[rgba(6,44,85,0.72)] px-4 py-2 text-sm tracking-[0.14em] uppercase">
              {SLIDES[slide].alt}
            </p>
          </div>
        </div>

        {/* piano keyboard */}
        <div className="keyboard relative -mx-[var(--gutter)] h-[clamp(84px,15svh,150px)] select-none" role="group" aria-label="Piano keys: each key shows a photo">
          <div className="absolute inset-x-0 top-0 z-30 h-[6px] bg-gradient-to-b from-[#020d1a] to-[#06213f] shadow-[0_1px_0_rgba(171,197,222,0.35)]" />
          <div className="flex h-full gap-[2px] pt-[6px]">
            {Array.from({ length: count }).map((_, k) => (
              <button
                key={k}
                className={`key-w flex-1 ${k === key ? "down" : ""}`}
                aria-label={`Play key ${k + 1}: ${SLIDES[k % N].alt}`}
                onPointerEnter={(e) => e.pointerType === "mouse" && press(k)}
                onClick={() => press(k, true)}
              />
            ))}
          </div>
          {Array.from({ length: octaves }).flatMap((_, o) =>
            BLACK_AFTER.map((w, b) => {
              const idx = o * 7 + w;
              const id = o * 5 + b;
              return (
                <button
                  key={id}
                  className={`key-b absolute top-[6px] z-20 ${black === id ? "down" : ""}`}
                  style={{ left: `${((idx + 1) / count) * 100}%`, width: `${(0.58 / count) * 100}%` }}
                  aria-label="Black key"
                  tabIndex={-1}
                  onPointerDown={() => { setBlack(id); playNote(BLACK_SEMI[b] + 12 * o); }}
                  onPointerUp={() => setBlack(null)}
                  onPointerLeave={() => setBlack(null)}
                />
              );
            })
          )}
        </div>
      </div>
    </section>
  );
}
