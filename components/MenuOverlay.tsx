"use client";

import { useEffect, useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import { getLenis } from "@/lib/scroll";
import { CONTACT } from "@/data/contact";

const LINKS = [
  { id: "01", label: "INICIO", href: "#inicio" },
  { id: "02", label: "EXPERIENCIA", href: "#experiencia" },
  { id: "03", label: "PROYECTOS", href: "#proyectos" },
  { id: "04", label: "SKILLS", href: "#skills" },
  { id: "05", label: "CONTACTO", href: "#contacto" },
];

export default function MenuOverlay({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
}) {
  const overlayRef = useRef<HTMLDivElement>(null);
  const tlRef = useRef<gsap.core.Timeline | null>(null);

  useLayoutEffect(() => {
    const el = overlayRef.current;
    if (!el) return;

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ paused: true });
      tl.set(el, { clipPath: "inset(0% 0% 100% 0%)" })
        .to(el, {
          clipPath: "inset(0% 0% 0% 0%)",
          duration: 0.7,
          ease: "power4.inOut",
        })
        .fromTo(
          ".menu-link",
          { yPercent: 120 },
          { yPercent: 0, duration: 0.5, stagger: 0.07, ease: "power3.out" },
          "-=0.25"
        )
        .fromTo(
          ".menu-meta",
          { opacity: 0, y: 12 },
          { opacity: 1, y: 0, duration: 0.4, stagger: 0.05 },
          "-=0.3"
        );
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        tl.timeScale(50);
      }
      tlRef.current = tl;
    }, el);

    return () => ctx.revert();
  }, []);

  useLayoutEffect(() => {
    const tl = tlRef.current;
    if (!tl) return;
    if (open) {
      tl.play();
      getLenis()?.stop();
    } else {
      tl.reverse();
      getLenis()?.start();
    }
    return () => {
      tl.reverse();
      getLenis()?.start();
    };
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  return (
    <div
      ref={overlayRef}
      style={{ clipPath: "inset(0% 0% 100% 0%)" }}
      aria-hidden={!open}
      inert={!open}
      className={`bg-notebook-lines fixed inset-0 z-40 flex flex-col text-ink md:hidden ${
        open ? "pointer-events-auto" : "pointer-events-none"
      }`}
    >
      <nav className="flex flex-1 flex-col justify-center px-6 pt-24 sm:px-12">
        {LINKS.map((link) => (
          <div key={link.href} className="overflow-hidden border-b border-ink/15">
            <a
              href={link.href}
              onClick={onClose}
              className="menu-link group flex items-baseline gap-4 py-3 sm:gap-8"
            >
              <span className="font-mono text-sm font-bold text-accent-orange">
                {link.id}
              </span>
              <span className="font-pixel text-5xl uppercase leading-none transition-transform duration-200 group-hover:translate-x-4 sm:text-7xl">
                {link.label}
              </span>
            </a>
          </div>
        ))}
      </nav>
      <div className="menu-meta flex flex-col gap-3 px-6 pb-10 text-sm uppercase sm:px-12">
        <span className="text-ink/60">Disponible para nuevos proyectos</span>
        <div className="flex flex-wrap items-center gap-3">
          <span className="w-fit bg-sticker-yellow px-2 py-0.5 font-bold">
            {CONTACT.email}
          </span>
          <a
            href={CONTACT.cvUrl}
            download={CONTACT.cvFileName}
            onClick={onClose}
            className="border border-ink bg-surface px-3 py-0.5 text-xs font-bold tracking-wider hover:bg-sticker-yellow"
          >
            DESCARGAR CV ↓
          </a>
        </div>
      </div>
    </div>
  );
}
