"use client";

import { useEffect, useState, type ReactNode } from "react";
import MenuOverlay from "./MenuOverlay";
import { CONTACT } from "@/data/contact";

type NavLink = { label: string; href: string; id: string; icon: ReactNode };

const iconProps = {
  width: 16,
  height: 16,
  viewBox: "0 0 24 24",
  fill: "currentColor",
  "aria-hidden": true,
} as const;

const NAV_LINKS: NavLink[] = [
  {
    label: "INICIO",
    href: "#inicio",
    id: "inicio",
    icon: (
      <svg {...iconProps}>
        <path d="m12 2 2.9 6.6 7.1.6-5.4 4.7 1.6 7-6.2-3.7-6.2 3.7 1.6-7L2 9.2l7.1-.6z" />
      </svg>
    ),
  },
  {
    label: "EXPERIENCIA",
    href: "#experiencia",
    id: "experiencia",
    icon: (
      <svg {...iconProps}>
        <path d="M9 4h6a2 2 0 0 1 2 2v2h3a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2v-9a2 2 0 0 1 2-2h3V6a2 2 0 0 1 2-2zm0 4h6V6H9z" />
      </svg>
    ),
  },
  {
    label: "PROYECTOS",
    href: "#proyectos",
    id: "proyectos",
    icon: (
      <svg {...iconProps}>
        <path d="M3 3h8v8H3zm10 0h8v8h-8zM3 13h8v8H3zm10 0h8v8h-8z" />
      </svg>
    ),
  },
  {
    label: "SKILLS",
    href: "#skills",
    id: "skills",
    icon: (
      <svg {...iconProps}>
        <path d="m12 2 10 10-10 10L2 12z" />
      </svg>
    ),
  },
];

const SECTION_IDS = ["inicio", "experiencia", "proyectos", "skills", "contacto"];

const circleBtn =
  "flex h-9 w-9 items-center justify-center rounded-full text-ink sticker-shadow transition-transform duration-150 hover:-translate-y-0.5";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("inicio");
  const toggle = () => setOpen((value) => !value);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(entry.target.id);
        });
      },
      { rootMargin: "-40% 0px -55% 0px" }
    );
    SECTION_IDS.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);

  return (
    <>
      <header className="fixed inset-x-0 top-0 z-50 flex h-14 items-stretch justify-between border-b border-notebook-line bg-surface/95 backdrop-blur-sm">
        <div className="flex items-stretch">
          <a
            href="#inicio"
            onClick={() => setOpen(false)}
            aria-label="Andy QA — inicio"
            className="flex items-center px-4"
          >
            <span className="flex h-8 w-8 items-center justify-center rounded-full bg-accent-pink sticker-shadow">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden>
                <circle cx="8.5" cy="10" r="1.4" fill="#fff" />
                <circle cx="15.5" cy="10" r="1.4" fill="#fff" />
                <path d="M7.5 14.5c1.2 2 7.8 2 9 0" stroke="#fff" strokeWidth="1.8" strokeLinecap="round" />
              </svg>
            </span>
          </a>
          <nav aria-label="Principal" className="hidden items-stretch md:flex">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                aria-current={active === link.id ? "page" : undefined}
                className={`flex items-center gap-2 px-5 font-mono text-xs font-bold tracking-widest uppercase transition-colors ${
                  active === link.id
                    ? "bg-sticker-yellow"
                    : "hover:bg-notebook-line/60"
                }`}
              >
                {link.icon}
                {link.label}
              </a>
            ))}
          </nav>
        </div>

        <div className="flex items-center gap-2 pr-3 sm:pr-4">
          <div className="hidden items-center gap-2 sm:flex">
            <a
              href={CONTACT.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className={`${circleBtn} bg-sticker-yellow`}
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
                <path d="M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5zM3 9.75h4V21H3zM10 9.75h3.8v1.6h.1c.6-1 1.9-1.9 3.9-1.9 4.1 0 4.7 2.6 4.7 6V21h-4v-5c0-1.3 0-2.9-1.8-2.9S14 14.5 14 15.9V21h-4z" />
              </svg>
            </a>
            <a
              href={CONTACT.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              className={`${circleBtn} bg-accent-pink`}
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
                <path d="M12 2a10 10 0 0 0-3.16 19.49c.5.09.68-.22.68-.48v-1.7c-2.78.6-3.37-1.34-3.37-1.34-.45-1.15-1.11-1.46-1.11-1.46-.9-.62.07-.6.07-.6 1 .07 1.53 1.03 1.53 1.03.9 1.52 2.34 1.08 2.91.83.09-.65.35-1.09.63-1.34-2.22-.25-4.55-1.11-4.55-4.94 0-1.09.39-1.98 1.03-2.68-.1-.25-.45-1.27.1-2.64 0 0 .84-.27 2.75 1.02a9.5 9.5 0 0 1 5 0c1.91-1.29 2.75-1.02 2.75-1.02.55 1.37.2 2.39.1 2.64.64.7 1.03 1.59 1.03 2.68 0 3.84-2.34 4.68-4.57 4.93.36.31.68.92.68 1.85v2.74c0 .27.18.58.69.48A10 10 0 0 0 12 2z" />
              </svg>
            </a>
            <a
              href={`mailto:${CONTACT.email}`}
              aria-label="Correo"
              className={`${circleBtn} bg-accent-green`}
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
                <path d="M3 5h18a1 1 0 0 1 1 1v.5l-10 6.5L2 6.5V6a1 1 0 0 1 1-1zm19 4.2V18a1 1 0 0 1-1 1H3a1 1 0 0 1-1-1V9.2l10 6.5z" />
              </svg>
            </a>
          </div>
          <a
            href="#contacto"
            className="hidden items-center gap-2 border-[1.5px] border-ink bg-surface px-4 py-2 font-mono text-xs font-bold tracking-widest uppercase transition-colors hover:bg-ink hover:text-surface md:flex"
          >
            <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
              <path d="M12 21s-8-5.3-8-11a4.5 4.5 0 0 1 8-2.8A4.5 4.5 0 0 1 20 10c0 5.700-8 11-8 11z" />
            </svg>
            CONTACTO
          </a>
          <button
            type="button"
            onClick={toggle}
            aria-label={open ? "Cerrar menú" : "Abrir menú"}
            aria-expanded={open}
            className="flex h-10 w-10 flex-col items-center justify-center gap-[5px] border-[1.5px] border-ink bg-sticker-yellow transition-transform active:scale-95 md:hidden"
          >
            <span
              className={`h-[2px] w-5 bg-ink transition-transform duration-200 ${
                open ? "translate-y-[3.5px] rotate-45" : ""
              }`}
            />
            <span
              className={`h-[2px] w-5 bg-ink transition-transform duration-200 ${
                open ? "-translate-y-[3.5px] -rotate-45" : ""
              }`}
            />
          </button>
        </div>
      </header>
      <MenuOverlay open={open} onClose={() => setOpen(false)} />
    </>
  );
}
