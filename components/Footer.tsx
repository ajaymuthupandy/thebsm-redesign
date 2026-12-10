import Image from "next/image";
import { NAV, CONTACT } from "@/lib/content";

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="wrap flex h-full flex-col justify-center gap-5 px-[var(--gutter)] py-6">
        <div className="flex flex-wrap items-center justify-between gap-5">
          <a href="#home" className="flex items-center gap-3">
            <span className="text-[28px] font-thin tracking-[0.04em]">THE BSM</span>
            <Image src="/img/logo.png" alt="" width={40} height={40} className="h-10 w-10" />
          </a>
          <nav className="flex flex-wrap gap-x-7 gap-y-2" aria-label="Footer">
            {NAV.slice(1).map((n) => (
              <a key={n.id} href={`#${n.id}`} className="nav-link">{n.label}</a>
            ))}
            <a href={CONTACT.instagram} target="_blank" rel="noopener noreferrer" className="nav-link">Instagram</a>
          </nav>
        </div>
        <div className="flex flex-wrap justify-between gap-2 border-t border-white/15 pt-4 text-sm text-white/60">
          <span>© 2026 The Bangalore School of Music &amp; Fine Arts</span>
          <span>No. 8, CBI Main Road, RT Nagar, Bangalore 560032</span>
        </div>
      </div>
    </footer>
  );
}
