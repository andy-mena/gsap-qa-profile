"use client";

import { useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { EXPERIENCE, type ExperienceItem } from "@/data/experience";
import { PROFILE } from "@/data/profile";
import { CONTACT } from "@/data/contact";

const ACCENT_STYLES: Record<
  ExperienceItem["accent"],
  { sticker: string; dot: string; bullet: string }
> = {
  yellow: {
    sticker: "bg-sticker-yellow -rotate-1",
    dot: "bg-sticker-yellow",
    bullet: "bg-accent-orange",
  },
  pink: {
    sticker: "bg-sticker-cream rotate-1",
    dot: "bg-accent-pink",
    bullet: "bg-accent-pink",
  },
  mint: {
    sticker: "bg-sticker-mint -rotate-1",
    dot: "bg-accent-green",
    bullet: "bg-accent-green",
  },
};

export default function Experience() {
  const sectionRef = useRef<HTMLElement>(null);

  useLayoutEffect(() => {
    const section = sectionRef.current;
    if (!section) return;
    gsap.registerPlugin(ScrollTrigger);

    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.fromTo(
          ".timeline-progress",
          { scaleY: 0 },
          {
            scaleY: 1,
            ease: "none",
            transformOrigin: "top center",
            scrollTrigger: {
              trigger: ".timeline-list",
              start: "top 75%",
              end: "bottom 70%",
              scrub: 0.4,
            },
          }
        );

        gsap.utils.toArray<HTMLElement>(".exp-item").forEach((item) => {
          gsap.fromTo(
            item,
            { opacity: 0, y: 28 },
            {
              opacity: 1,
              y: 0,
              duration: 0.65,
              ease: "power3.out",
              scrollTrigger: {
                trigger: item,
                start: "top 85%",
              },
            }
          );
        });
      });
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="experiencia"
      ref={sectionRef}
      className="scroll-mt-16 border-t border-notebook-line px-4 py-24 sm:px-8"
    >
      <div className="mx-auto max-w-5xl">
        <div className="mb-14 flex flex-col justify-between gap-6 border-b border-ink/15 pb-8 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="font-hand text-3xl font-bold text-accent-orange">
              mi recorrido
            </p>
            <div className="mt-1 flex flex-wrap items-center gap-3">
              <h2 className="font-sans text-[clamp(2rem,5vw,3.5rem)] leading-none font-semibold tracking-tight">
                Experiencia
              </h2>
              <span className="-rotate-2 rounded-full border-2 border-surface bg-sticker-yellow px-3.5 py-1 font-mono text-xs font-bold tracking-widest uppercase sticker-shadow">
                HISTORY TIME
              </span>
            </div>
            <p className="mt-4 font-sans text-sm leading-relaxed text-ink/80 sm:text-base">
              {PROFILE.summary}
            </p>
          </div>

          <a
            href={CONTACT.cvUrl}
            download={CONTACT.cvFileName}
            className="inline-flex w-fit shrink-0 items-center gap-3 border-[1.5px] border-ink bg-sticker-yellow px-5 py-3 font-mono text-xs font-bold tracking-widest uppercase sticker-shadow transition-transform duration-150 hover:-translate-y-0.5"
          >
            <svg
              width="16"
              height="16"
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

        <div className="timeline-list relative pl-8 md:pl-0">
          <div
            className="absolute top-2 bottom-2 left-3 w-[2px] bg-ink/15 md:left-[220px]"
            aria-hidden
          >
            <span className="timeline-progress block h-full w-full bg-accent-orange" />
          </div>

          <ol className="flex flex-col gap-12">
            {EXPERIENCE.map((item) => {
              const style = ACCENT_STYLES[item.accent];
              return (
                <li
                  key={item.id}
                  className="exp-item relative grid grid-cols-1 gap-4 md:grid-cols-[220px_1fr] md:gap-10"
                >
                  <span
                    className={`absolute top-2 -left-[27px] z-10 h-4 w-4 rounded-full border-2 border-surface sticker-shadow md:left-[213px] ${style.dot}`}
                    aria-hidden
                  />

                  <div className="flex flex-col items-start gap-2 md:items-end md:pr-6 md:text-right">
                    <span
                      className={`inline-block border-2 border-surface px-3 py-1 font-mono text-xs font-bold tracking-wider uppercase sticker-shadow ${style.sticker}`}
                    >
                      {item.period}
                    </span>
                    <div className="flex flex-wrap items-center gap-2 md:justify-end">
                      <span className="font-mono text-[11px] font-bold tracking-widest text-ink/60 uppercase">
                        {item.type === "work" ? "EXPERIENCIA" : "EDUCACIÓN"}
                      </span>
                      {item.current && (
                        <span className="inline-flex items-center gap-1.5 rounded-full bg-ink px-2.5 py-0.5 font-mono text-[10px] font-bold tracking-widest text-surface uppercase">
                          <span
                            className="h-1.5 w-1.5 animate-pulse rounded-full bg-accent-green"
                            aria-hidden
                          />
                          ACTUAL
                        </span>
                      )}
                    </div>
                    <span className="font-mono text-xs text-ink/65">
                      {item.location}
                    </span>
                  </div>

                  <article className="border-[1.5px] border-ink/15 bg-surface p-6 sticker-shadow transition-transform duration-200 hover:-translate-y-0.5 sm:p-7">
                    <div className="flex flex-col gap-1 border-b border-ink/10 pb-4">
                      <h3 className="font-sans text-lg font-bold tracking-tight sm:text-xl">
                        {item.role}
                      </h3>
                      <p className="font-hand text-2xl font-bold text-accent-orange">
                        {item.organization}
                      </p>
                    </div>

                    <ul className="mt-4 flex flex-col gap-2.5 text-left">
                      {item.highlights.map((point) => (
                        <li
                          key={point}
                          className="flex items-start gap-3 font-sans text-sm leading-relaxed text-ink/85"
                        >
                          <span
                            className={`mt-2 h-1.5 w-1.5 shrink-0 ${style.bullet}`}
                            aria-hidden
                          />
                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>

                    <ul className="mt-5 flex flex-wrap gap-2">
                      {item.tags.map((tag) => (
                        <li
                          key={tag}
                          className="border border-ink/15 bg-notebook px-2.5 py-1 font-mono text-[11px] font-bold uppercase"
                        >
                          {tag}
                        </li>
                      ))}
                    </ul>
                  </article>
                </li>
              );
            })}
          </ol>
        </div>
      </div>
    </section>
  );
}
