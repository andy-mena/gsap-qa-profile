"use client";

import { useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

const SKILLS = [
  "Planificación de pruebas",
  "Casos de prueba",
  "Cypress",
  "Playwright",
  "Postman / REST",
  "SQL",
  "Git / CI-CD",
  "Jira / TestRail",
  "Regresión & Smoke",
  "API Testing",
  "Documentación QA",
  "Reporte de bugs",
];

export default function Skills() {
  const sectionRef = useRef<HTMLElement>(null);

  useLayoutEffect(() => {
    const section = sectionRef.current;
    if (!section) return;
    gsap.registerPlugin(ScrollTrigger);

    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.utils.toArray<HTMLElement>(".skill-bar").forEach((bar) => {
          gsap.fromTo(
            bar,
            { scaleX: 0 },
            {
              scaleX: 1,
              ease: "none",
              transformOrigin: "left center",
              scrollTrigger: {
                trigger: bar,
                start: "top 88%",
                end: "bottom 60%",
                scrub: 0.4,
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
      id="skills"
      ref={sectionRef}
      className="scroll-mt-20 border-t-3 border-ink px-4 py-24 sm:px-8"
    >
      <div className="mb-12 flex flex-wrap items-end justify-between gap-4 border-b-3 border-ink pb-4">
        <h2 className="flex items-center gap-4 font-display text-4xl uppercase sm:text-6xl">
          <span className="font-mono text-base font-bold text-cobalt">[ 03 ]</span>
          Skills & Stack
        </h2>
        <p className="font-mono text-xs font-bold uppercase text-ink/60">
          Algunos con evidencia de bugs
        </p>
      </div>

      <ul className="mx-auto max-w-4xl">
        {SKILLS.map((skill) => (
          <li
            key={skill}
            className="relative overflow-hidden border-t-3 border-ink py-4 last:border-b-3"
          >
            <span className="skill-bar absolute inset-0 bg-chrome" aria-hidden />
            <div className="relative flex items-center justify-between gap-4">
              <span className="font-display text-xl uppercase sm:text-3xl">
                {skill}
              </span>
              <span className="font-mono text-xs font-bold uppercase text-ink/50">
                [ QA ]
              </span>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
