"use client";

import Image from "next/image";
import { useEffect, useState } from "react";

export default function About() {
  const [flipped, setFlipped] = useState(false);
  useEffect(() => {
    const t = setInterval(() => setFlipped((f) => !f), 4800);
    return () => clearInterval(t);
  }, []);

  return (
    <section id="about" className="frame bg-white">
      <div className="wrap grid h-full min-h-0 grid-cols-1 gap-[var(--gap)] lg:grid-cols-[1.05fr_1fr]">
        {/* 3D flip: the school / the founder */}
        <button
          className={`flip reveal-flip relative min-h-[380px] w-full text-left lg:min-h-0 ${flipped ? "is-flipped" : ""}`}
          onClick={() => setFlipped((f) => !f)}
          aria-label="Flip between the school and its founder"
        >
          <div className="flip-inner">
            <div className="flip-face">
              <Image src="/img/school.webp" alt="Students and faculty at The Bangalore School of Music" fill sizes="(min-width:1024px) 85vw, 200vw" className="object-cover" />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[rgba(6,44,85,0.85)] to-transparent p-6 pt-24 text-white">
                <p className="text-2xl font-thin tracking-[0.06em]">The School</p>
                <p className="text-white/80">A non-profit trust, teaching since 1987.</p>
              </div>
            </div>
            <div className="flip-face flip-back">
              <Image src="/img/founder.webp" alt="Aruna Sunderlal, founder of the BSM" fill sizes="(min-width:1024px) 85vw, 200vw" className="object-cover" />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[rgba(6,44,85,0.88)] to-transparent p-6 pt-24 text-white">
                <p className="text-2xl font-thin tracking-[0.06em]">Aruna Sunderlal</p>
                <p className="text-white/80">Founder. Opera-trained mezzo-soprano, trained in England and Germany.</p>
              </div>
            </div>
          </div>
        </button>

        <div className="grid min-h-0 grid-rows-[auto_1fr] gap-[var(--gap)]">
          <div className="reveal flex flex-col gap-4 rounded-[20px] bg-[var(--mist)] p-[clamp(20px,2.4vw,36px)]">
            <h2 className="title text-[var(--navy)]">A world where music unites</h2>
            <p className="lead text-[var(--ink)]/80">
              Western classical music for every age and walk of life, with Hindustani and Carnatic recitals bringing
              European and Indian musicians together.
            </p>
          </div>

          <div className="grid min-h-0 grid-cols-2 gap-[var(--gap)]">
            <div className="reveal flex flex-col justify-between gap-4 rounded-[20px] bg-[var(--navy)] p-[clamp(20px,2vw,30px)] text-white">
              <p className="text-[clamp(1.4rem,2vw,2rem)] font-thin leading-snug tracking-[0.03em]">
                To unite the world through Music &amp; Art.
              </p>
              <p className="text-sm text-white/75">
                Grooming a generation of Indian ambassadors of peace through music.
              </p>
            </div>
            <div className="reveal relative min-h-[200px] overflow-hidden rounded-[20px]">
              <Image src="/img/learn.webp" alt="A young student playing saxophone" fill sizes="(min-width:1024px) 30vw, 100vw" className="parallax-img object-cover" />
            </div>
            <div className="reveal col-span-2 grid grid-cols-3 gap-[var(--gap)]">
              {[
                ["Discipline", "Built through daily practice"],
                ["Confidence", "Earned on stage"],
                ["Joy", "For life, and for some a career"],
              ].map(([h, l]) => (
                <div key={h} className="rounded-[18px] border border-[var(--sky)] p-4 transition-colors duration-500 hover:bg-[var(--sky)]/30">
                  <p className="text-lg font-normal text-[var(--navy)]">{h}</p>
                  <p className="text-sm text-[var(--ink)]/70">{l}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
