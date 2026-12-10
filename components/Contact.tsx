import { CONTACT } from "@/lib/content";

export default function Contact() {
  const rows = [
    { k: "Call", v: CONTACT.phone, href: `tel:${CONTACT.phone.replace(/-/g, "")}` },
    { k: "WhatsApp", v: CONTACT.whatsapp, href: `https://wa.me/91${CONTACT.whatsapp}` },
    { k: "Email", v: CONTACT.email, href: `mailto:${CONTACT.email}` },
  ];
  return (
    <section id="contact" className="frame bg-[var(--mist)]">
      <div className="wrap reveal relative grid h-full min-h-0 overflow-hidden rounded-[24px] bg-[var(--navy)] max-lg:grid-rows-[300px_auto] lg:block">
        <iframe
          title="Map to The Bangalore School of Music"
          src="https://www.google.com/maps?q=The+Bangalore+School+of+Music+CBI+Road+RT+Nagar+Bangalore&output=embed"
          className="h-full w-full border-0 lg:absolute lg:inset-0"
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
        />
        <div className="relative flex flex-col justify-center gap-[clamp(10px,1.8vh,18px)] bg-[var(--navy)] p-[clamp(22px,2.6vw,40px)] text-white lg:absolute lg:top-4 lg:right-4 lg:bottom-4 lg:w-[min(460px,40%)] lg:rounded-[20px] lg:shadow-[0_30px_60px_-20px_rgba(0,0,0,0.55)]">
          <h2 className="title [@media(max-height:820px)]:text-[2.2rem]">Visit Us</h2>
          <address className="lead not-italic text-white/80">
            {CONTACT.address.map((l) => (
              <span key={l} className="block">{l}</span>
            ))}
          </address>
          <div className="grid">
            {rows.map((r) => (
              <a key={r.k} href={r.href} className="group flex items-center justify-between gap-4 border-b border-white/15 py-[clamp(8px,1.4vh,12px)]">
                <span className="caps text-[var(--sky)]">{r.k}</span>
                <span className="text-[clamp(1rem,1.2vw,1.15rem)] transition-transform duration-500 group-hover:-translate-x-1">{r.v}</span>
              </a>
            ))}
          </div>
          <div className="flex flex-wrap gap-3 pt-1 [@media(min-width:1024px)_and_(max-height:820px)]:hidden">
            <a href={CONTACT.form} target="_blank" rel="noopener noreferrer" className="btn btn-solid">
              Apply Now <span className="arrow">→</span>
            </a>
            <a href={CONTACT.instagram} target="_blank" rel="noopener noreferrer" className="btn btn-ghost">
              Instagram
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
