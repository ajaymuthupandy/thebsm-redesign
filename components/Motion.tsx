"use client";

import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger, useGSAP);

/** All scroll-triggered motion. Transform/opacity only, nothing pinned, every element stays inside its section. */
export default function Motion() {
  useGSAP(() => {
    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      gsap.utils.toArray<HTMLElement>(".reveal").forEach((el) => {
        gsap.from(el, {
          y: 36,
          opacity: 0,
          duration: 0.9,
          ease: "power3.out",
          scrollTrigger: { trigger: el, start: "top 88%", once: true },
        });
      });

      // programme cards rise in, each photo settles like a camera finding focus (transform/opacity only)
      const progTrigger = { trigger: "#programmes", start: "top 75%", once: true };
      gsap.from(".prog-card", { y: 50, opacity: 0, duration: 0.9, ease: "power3.out", stagger: 0.07, scrollTrigger: progTrigger, clearProps: "transform,opacity" });
      gsap.from(".prog-zoom", { scale: 1.16, duration: 1.6, ease: "power2.out", stagger: 0.07, scrollTrigger: progTrigger, clearProps: "transform" });

      // about card swings in like a page turning
      gsap.from(".reveal-flip", {
        rotateY: 28,
        x: -40,
        opacity: 0,
        transformPerspective: 1400,
        transformOrigin: "left center",
        duration: 1.3,
        ease: "expo.out",
        scrollTrigger: { trigger: "#about", start: "top 72%", once: true },
      });

      // chamber panels slide up with a clip reveal
      gsap.from(".ens-panel", {
        clipPath: "inset(100% 0% 0% 0% round 22px)",
        y: 40,
        duration: 1.1,
        ease: "expo.out",
        stagger: 0.12,
        scrollTrigger: { trigger: "#ensembles", start: "top 70%", once: true },
      });

      // gentle parallax inside clipped image frames
      gsap.utils.toArray<HTMLElement>(".parallax-img").forEach((img) => {
        gsap.fromTo(
          img,
          { yPercent: -6, scale: 1.16 },
          {
            yPercent: 6,
            scale: 1.16,
            ease: "none",
            scrollTrigger: { trigger: img.parentElement, start: "top bottom", end: "bottom top", scrub: true },
          }
        );
      });
    });
    // marquees only run while visible
    const io = new IntersectionObserver((es) => es.forEach((e) => e.target.classList.toggle("idle", !e.isIntersecting)));
    document.querySelectorAll(".marquee-row").forEach((el) => io.observe(el));
    return () => { mm.revert(); io.disconnect(); };
  });
  return null;
}
