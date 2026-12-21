"use client";

import { useLayoutEffect, useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { PROFILE } from "@/data/profile";
import { CONTACT } from "@/data/contact";

function Avatar({ src, side }: { src?: string; side: "left" | "right" }) {
  const pos =
    side === "left"
      ? "left-[8%] top-[46%] xl:left-[12%]"
      : "right-[8%] top-[52%] xl:right-[12%]";
  return (
    <div className={`hero-avatar absolute hidden lg:block ${pos}`}>
      <div className="hero-avatar-inner flex h-20 w-20 items-center justify-center overflow-hidden rounded-full border-[5px] border-accent-orange bg-sticker-cream sticker-shadow">
        {src ? (
          <Image src={src} alt="Foto de Andy" width={80} height={80} className="h-full w-full object-cover" />
        ) : side === "left" ? (
          <svg width="38" height="38" viewBox="0 0 24 24" fill="none" stroke="#141414" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
            <path d="m8 7-5 5 5 5M16 7l5 5-5 5M14 4l-4 16" />
          </svg>
        ) : (
          <svg width="38" height="38" viewBox="0 0 24 24" fill="none" stroke="#141414" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
            <path d="M9 3h6M10 3v6l-5 9a2 2 0 0 0 1.8 3h10.4A2 2 0 0 0 19 18l-5-9V3M8 15h8" />
          </svg>
        )}
      </div>
    </div>
  );
}

function Arrow({ className }: { className: string }) {
  return (
    <svg className={className} width="44" height="36" viewBox="0 0 44 36" fill="none" stroke="#141414" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <path d="M4 32c14-2 28-8 34-24M38 8l1-6M38 8l-6 2" />
    </svg>
  );
}

export default function Hero() {
  const rootRef = useRef<HTMLElement>(null);

  useLayoutEffect(() => {
    const el = rootRef.current;
    if (!el) return;

    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const tl = gsap.timeline({ defaults: { ease: "power3.out" } });
        tl.fromTo(".hero-intro", { opacity: 0, y: 12 }, { opacity: 1, y: 0, duration: 0.5, delay: 0.1 })
          .fromTo(".hero-frame", { strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: 0.9, ease: "power2.inOut" }, "-=0.2")
          .fromTo(".hero-name", { opacity: 0, scale: 0.9 }, { opacity: 1, scale: 1, duration: 0.6, ease: "back.out(1.7)" }, "-=0.6")
          .fromTo(".hero-sticker", { scale: 0, opacity: 0 }, { scale: 1, opacity: 1, duration: 0.5, ease: "back.out(2)", stagger: 0.1 }, "-=0.2")
          .fromTo(".hero-fade", { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.6, stagger: 0.1 }, "-=0.3")
          .fromTo(".hero-avatar", { scale: 0 }, { scale: 1, duration: 0.5, ease: "back.out(2)", stagger: 0.15 }, "-=0.4");
        gsap.to(".hero-avatar-inner", {
          y: -6,
          duration: 1.8,
          ease: "sine.inOut",
          yoyo: true,
          repeat: -1,
          stagger: 0.3,
        });
      });
    }, el);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="inicio"
      ref={rootRef}
      className="relative flex min-h-svh flex-col items-center justify-center overflow-hidden px-4 pt-24 pb-16 text-center"
    >
      <Avatar src={PROFILE.avatars.left} side="left" />
      <Avatar src={PROFILE.avatars.right} side="right" />

      <div className="relative flex flex-col items-center">
        <p className="hero-intro font-hand text-3xl font-bold">
          {PROFILE.introLabel}
          <svg className="mx-auto" width="80" height="10" viewBox="0 0 80 10" fill="none" stroke="#141414" strokeWidth="2" strokeLinecap="round" aria-hidden>
            <path d="M2 3c20-2 50-2 76 0M10 8c20-2 40-2 60 0" />
          </svg>
        </p>

        <div className="relative mt-4">
          <span className="hero-sticker absolute -top-5 -left-16 z-10 hidden -rotate-6 rounded-full border-2 border-surface bg-sticker-mint px-4 py-1.5 font-mono text-xs font-bold tracking-widest sticker-shadow sm:block">
            {PROFILE.topPills.left}
          </span>
          <span className="hero-sticker absolute -top-3 -right-20 z-10 hidden rotate-6 rounded-full border-2 border-surface bg-sticker-cream px-4 py-1.5 font-mono text-xs font-bold tracking-widest sticker-shadow sm:block">
            {PROFILE.topPills.right}
          </span>

          <div className="relative px-8 py-6 sm:px-14 sm:py-8">
            <svg className="absolute inset-0 h-full w-full overflow-visible" viewBox="0 0 100 100" preserveAspectRatio="none" fill="none" aria-hidden>
              <path
                className="hero-frame"
                d="M1 2 L99 0.5 L100 97 L2 99 Z"
                pathLength={1}
                strokeDasharray={1}
                stroke="#f05a28"
                strokeWidth={2.5}
                strokeLinejoin="round"
                vectorEffect="non-scaling-stroke"
              />
            </svg>
            <h1 className="hero-name font-pixel text-[clamp(4.5rem,15vw,10rem)] leading-none tracking-wider">
              {PROFILE.name}
            </h1>
          </div>

          <div className="hero-sticker absolute -bottom-9 -left-24 z-10 hidden items-start gap-1 md:flex">
            <span className="-rotate-3 bg-sticker-yellow px-4 py-2 font-hand text-xl font-bold sticker-shadow">
              {PROFILE.roleNote}
            </span>
            <Arrow className="-mt-5" />
          </div>
          <div className="hero-sticker absolute -right-24 -bottom-8 z-10 hidden items-start gap-1 md:flex">
            <Arrow className="-mt-5 -scale-x-100" />
            <span className="rotate-2 bg-sticker-mint px-4 py-2 font-hand text-xl font-bold sticker-shadow">
              {PROFILE.locationNote}
            </span>
          </div>
        </div>

        <p className="hero-fade mt-14 flex items-center gap-2 font-mono text-[11px] font-bold tracking-[0.16em] uppercase">
          <span className="h-2.5 w-2.5 animate-pulse rounded-full bg-accent-blue" aria-hidden />
          {PROFILE.status}
        </p>
      </div>

      <h2 className="hero-fade mt-10 max-w-3xl font-sans text-[clamp(1.9rem,4.5vw,3.5rem)] leading-[1.15] font-semibold tracking-tight">
        {PROFILE.headlineTop}
        <br />
        {PROFILE.headlineBottom}{" "}
        <svg className="inline-block h-[0.8em] w-[0.8em] align-middle" viewBox="0 0 24 24" aria-hidden>
          <circle cx="12" cy="12" r="10" fill="none" stroke="#1fa866" strokeWidth="3" />
          <circle cx="12" cy="12" r="4" fill="#1fa866" />
        </svg>{" "}
        <svg className="inline-block h-[0.8em] w-[0.8em] align-middle" viewBox="0 0 24 24" aria-hidden>
          <g fill="#f25c95">
            <circle cx="12" cy="5" r="4" />
            <circle cx="19" cy="10" r="4" />
            <circle cx="16" cy="18" r="4" />
            <circle cx="8" cy="18" r="4" />
            <circle cx="5" cy="10" r="4" />
          </g>
          <circle cx="12" cy="12" r="3" fill="#141414" />
        </svg>
      </h2>

      <div className="hero-fade mt-10 flex flex-wrap items-center justify-center gap-4">
        <a
          href="#contacto"
          className="group inline-flex items-center gap-3 bg-ink p-2 pr-6 font-mono text-xs font-bold tracking-widest text-surface uppercase transition-transform hover:-translate-y-1"
        >
          <span
            className="flex h-9 w-9 items-center justify-center bg-accent-blue text-base transition-transform group-hover:rotate-45"
            aria-hidden
          >
            ↗
          </span>
          {PROFILE.ctaLabel}
        </a>
        <a
          href={CONTACT.cvUrl}
          download={CONTACT.cvFileName}
          className="inline-flex items-center gap-2.5 border-[1.5px] border-ink bg-surface px-5 py-3.5 font-mono text-xs font-bold tracking-widest uppercase sticker-shadow transition-all hover:-translate-y-1 hover:bg-sticker-yellow"
        >
          <svg
            width="15"
            height="15"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden
          >
            <path d="M12 3v12m0 0-4-4m4 4 4-4M4 17v2a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-2" />
          </svg>
          {PROFILE.cvLabel}
        </a>
      </div>
    </section>
  );
}
