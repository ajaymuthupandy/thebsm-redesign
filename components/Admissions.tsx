import Image from "next/image";
import { CONTACT, GALLERY_A, GALLERY_B } from "@/lib/content";

function Row({ imgs, rev }: { imgs: string[]; rev?: boolean }) {
  const all = [...imgs, ...imgs];
  return (
    <div className="marquee-row min-h-0 overflow-hidden">
      <div className={`marquee h-full ${rev ? "rev" : ""}`}>
        {all.map((src, k) => (
          <div key={k} className="relative aspect-[4/3] h-full overflow-hidden rounded-[18px]" aria-hidden={k >= imgs.length}>
            <Image src={src} alt={k < imgs.length ? "Life at the BSM" : ""} fill sizes="(min-width:1024px) 90vw, 130vw" className="object-cover transition-transform duration-700 hover:scale-105" />
          </div>
        ))}
      </div>
    </div>
  );
}

export default function Admissions() {
  return (
    <section id="admissions" className="frame bg-[var(--navy)] text-white">
      <div className="wrap grid h-full min-h-0 grid-cols-1 gap-[clamp(20px,3vw,44px)] lg:grid-cols-[0.8fr_1.2fr]">
        <div className="reveal flex min-h-0 flex-col gap-5">
          <h2 className="title">Open for Admissions</h2>
          <p className="lead text-white/80">
            An equal opportunity school for Western classical, jazz and contemporary music. Where words fail, music speaks.
          </p>
          <div className="flex flex-wrap gap-3">
            <a href={CONTACT.form} target="_blank" rel="noopener noreferrer" className="btn btn-solid">
              Admission Form <span className="arrow">→</span>
            </a>
            <a href={`https://wa.me/91${CONTACT.whatsapp}`} target="_blank" rel="noopener noreferrer" className="btn btn-ghost">
              WhatsApp Us
            </a>
          </div>
          <div className="relative min-h-[200px] flex-1 overflow-hidden rounded-[20px]">
            <Image src="/img/men.webp" alt="Bangalore Men choir performing at The BSM" fill sizes="(min-width:1024px) 70vw, 200vw" className="parallax-img object-cover" />
          </div>
        </div>
        <div className="adm-stage grid h-[420px] grid-rows-2 lg:h-auto gap-[var(--gap)] lg:min-h-0" style={{ perspective: "1400px" }}>
          <div className="adm-tilt adm-a grid min-h-0" style={{ transformStyle: "preserve-3d" }}>
            <Row imgs={GALLERY_A} />
          </div>
          <div className="adm-tilt adm-b grid min-h-0" style={{ transformStyle: "preserve-3d" }}>
            <Row imgs={GALLERY_B} rev />
          </div>
        </div>
      </div>
    </section>
  );
}
