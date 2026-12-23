"use client";

import { useLayoutEffect, useRef, useState } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { projects, type ProjectTabAccent } from "@/data/projects";

const TAB_INACTIVE_STYLES: Record<ProjectTabAccent, string> = {
  blue: "bg-accent-blue text-surface hover:brightness-110",
  yellow: "bg-sticker-yellow text-ink hover:brightness-95",
  pink: "bg-accent-pink text-surface hover:brightness-110",
  mint: "bg-sticker-mint text-ink hover:brightness-95",
};

export default function Projects() {
  const sectionRef = useRef<HTMLElement>(null);
  const panelContentRef = useRef<HTMLDivElement>(null);
  const hasMountedRef = useRef(false);
  const [activeIndex, setActiveIndex] = useState(0);

  const activeProject = projects[activeIndex] ?? projects[0];
  const isComingSoon = Boolean(activeProject.comingSoon);
  const projectUrl = activeProject.url?.trim() ?? "";
  const hasRealUrl = !isComingSoon && projectUrl !== "" && projectUrl !== "#";

  useLayoutEffect(() => {
    const section = sectionRef.current;
    if (!section) return;
    gsap.registerPlugin(ScrollTrigger);

    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.fromTo(
          ".projects-folder",
          { y: 36, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.7,
            ease: "power3.out",
            scrollTrigger: {
              trigger: ".projects-folder",
              start: "top 85%",
            },
          }
        );
      });
    }, section);

    return () => ctx.revert();
  }, []);

  useLayoutEffect(() => {
    if (!hasMountedRef.current) {
      hasMountedRef.current = true;
      return;
    }
    const content = panelContentRef.current;
    if (!content) return;

    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.fromTo(
          content,
          { opacity: 0, y: 12 },
          { opacity: 1, y: 0, duration: 0.35, ease: "power2.out" }
        );
      });
    }, content);

    return () => ctx.revert();
  }, [activeIndex]);

  return (
    <section
      id="proyectos"
      ref={sectionRef}
      className="scroll-mt-20 px-4 py-24 sm:px-8"
    >
      <div className="mx-auto max-w-6xl">
        {/* Encabezado alineado con Hero / Experience, sin fecha */}
        <div className="mb-12 border-b border-ink/15 pb-6">
          <p className="font-hand text-3xl font-bold text-accent-orange">
            trabajo seleccionado
          </p>
          <div className="mt-1 flex flex-wrap items-center gap-3">
            <h2 className="font-sans text-[clamp(2rem,5vw,3.5rem)] leading-none font-semibold tracking-tight">
              Proyectos
            </h2>
            <span className="-rotate-2 rounded-full border-2 border-surface bg-sticker-mint px-3.5 py-1 font-mono text-xs font-bold tracking-widest uppercase sticker-shadow">
              QA & WEB
            </span>
          </div>
        </div>

        {/* Carpeta estilo mockup */}
        <div className="projects-folder">
          {/* Pestañas superiores */}
          <div
            role="tablist"
            aria-label="Selector de proyectos"
            className="grid grid-cols-2 gap-1.5 sm:flex sm:flex-wrap sm:items-end sm:gap-0"
          >
            {projects.map((project, index) => {
              const isActive = index === activeIndex;
              const isFirst = index === 0;
              const tabShapeClass = isFirst
                ? "sm:folder-tab-first"
                : "sm:folder-tab sm:-ml-3";

              return (
                <button
                  key={project.id}
                  type="button"
                  role="tab"
                  id={`tab-${project.id}`}
                  aria-selected={isActive}
                  aria-controls={`panel-${project.id}`}
                  onClick={() => setActiveIndex(index)}
                  className={`relative flex cursor-pointer items-center justify-center gap-2 px-4 py-3 font-mono text-xs font-bold tracking-[0.14em] uppercase transition-all duration-200 sm:justify-start sm:px-7 sm:py-3.5 ${tabShapeClass} ${
                    isActive
                      ? "z-20 bg-ink text-surface"
                      : `z-10 ${TAB_INACTIVE_STYLES[project.tabAccent]}`
                  }`}
                >
                  <span aria-hidden>{project.comingSoon ? "◌" : "✦"}</span>
                  <span>{project.tabLabel}</span>
                  {project.comingSoon && (
                    <span
                      className={`rounded-full px-1.5 py-0.5 text-[9px] tracking-[0.1em] ${
                        isActive
                          ? "bg-sticker-yellow text-ink"
                          : "bg-ink/15 text-current"
                      }`}
                    >
                      PRÓX.
                    </span>
                  )}
                </button>
              );
            })}
          </div>

          {/* Cuerpo oscuro de la carpeta */}
          <div
            role="tabpanel"
            id={`panel-${activeProject.id}`}
            aria-labelledby={`tab-${activeProject.id}`}
            className="relative z-10 bg-ink p-6 text-surface sticker-shadow sm:p-10 lg:p-12"
          >
            <div
              ref={panelContentRef}
              className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.25fr)] lg:gap-12"
            >
              {/* Columna izquierda: título, descripción, CTA y tags biselados */}
              <div className="flex flex-col justify-between gap-8">
                <div>
                  {isComingSoon && (
                    <span className="mb-4 inline-flex items-center gap-2 rounded-full bg-sticker-yellow px-3.5 py-1 font-mono text-[11px] font-bold tracking-[0.14em] text-ink uppercase">
                      <span aria-hidden>◌</span>
                      <span>En espera · Próximamente</span>
                    </span>
                  )}

                  <h3 className="font-sans text-3xl leading-[1.08] font-semibold tracking-tight sm:text-5xl">
                    {activeProject.title}
                  </h3>
                  <p className="mt-4 max-w-md font-sans text-sm leading-relaxed text-surface/75 sm:text-base">
                    {activeProject.description}
                  </p>

                  <div className="mt-7 flex flex-wrap items-center gap-6">
                    {isComingSoon ? (
                      <span className="inline-flex items-center gap-2 border-b border-dashed border-surface/40 pb-1 font-mono text-xs font-bold tracking-[0.16em] text-surface/70 uppercase">
                        <span>Próximamente disponible</span>
                      </span>
                    ) : (
                      <>
                        <a
                          href={projectUrl || "#"}
                          target={hasRealUrl ? "_blank" : undefined}
                          rel={hasRealUrl ? "noopener noreferrer" : undefined}
                          onClick={(event) => {
                            if (!hasRealUrl) event.preventDefault();
                          }}
                          aria-disabled={!hasRealUrl}
                          className={`group inline-flex items-center gap-2 border-b border-surface/80 pb-1 font-mono text-xs font-bold tracking-[0.16em] uppercase transition-colors ${
                            hasRealUrl
                              ? "hover:border-sticker-yellow hover:text-sticker-yellow"
                              : "cursor-default text-surface/80"
                          }`}
                        >
                          <span>{activeProject.ctaLabel ?? "VER PROYECTO"}</span>
                          <span
                            className="transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                            aria-hidden
                          >
                            ↗
                          </span>
                        </a>

                        {activeProject.repoUrl && (
                          <a
                            href={activeProject.repoUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="group inline-flex items-center gap-2 border-b border-surface/40 pb-1 font-mono text-xs font-bold tracking-[0.16em] text-surface/75 uppercase transition-colors hover:border-sticker-mint hover:text-sticker-mint"
                          >
                            <span>REPOSITORIO</span>
                            <span
                              className="transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                              aria-hidden
                            >
                              ↗
                            </span>
                          </a>
                        )}
                      </>
                    )}
                  </div>
                </div>

                {/* Etiquetas con esquina biselada estilo mockup */}
                <ul className="flex flex-wrap gap-3">
                  {activeProject.tags.map((tag) => (
                    <li
                      key={tag}
                      className={
                        isComingSoon
                          ? "border border-dashed border-surface/40 bg-surface/10 px-4 py-2 font-mono text-[11px] font-bold tracking-[0.14em] text-surface/80 uppercase"
                          : "project-tag-chamfer bg-surface px-4 py-2 font-mono text-[11px] font-bold tracking-[0.14em] text-ink uppercase"
                      }
                    >
                      {tag}
                    </li>
                  ))}
                </ul>
              </div>

              {/* Columna derecha: vista previa enmarcada con cintas adhesivas */}
              <div className="relative flex items-center justify-center pt-2">
                {/* Cintas adhesivas superiores */}
                <span
                  aria-hidden
                  className="pointer-events-none absolute -top-1 left-4 z-20 h-6 w-16 -rotate-12 bg-surface/30 backdrop-blur-[1px] sm:left-8 sm:w-20"
                />
                <span
                  aria-hidden
                  className="pointer-events-none absolute -top-1 right-4 z-20 h-6 w-16 rotate-12 bg-surface/30 backdrop-blur-[1px] sm:right-8 sm:w-20"
                />

                <div className="relative aspect-[16/10] w-full overflow-hidden border-2 border-surface bg-[#1d1e19]">
                  {activeProject.image ? (
                    <Image
                      src={activeProject.image}
                      alt={
                        activeProject.imageAlt ??
                        `Captura del proyecto ${activeProject.title}`
                      }
                      fill
                      sizes="(max-width: 1024px) 100vw, 55vw"
                      className="object-cover"
                    />
                  ) : isComingSoon ? (
                    <div className="relative flex h-full w-full flex-col items-center justify-center gap-3 p-6 text-center">
                      <div
                        aria-hidden
                        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(246,208,77,0.16),transparent_62%)]"
                      />
                      <span className="relative inline-flex items-center gap-2 rounded-full border border-sticker-yellow/50 bg-sticker-yellow/15 px-3.5 py-1 font-mono text-[11px] font-bold tracking-[0.16em] text-sticker-yellow uppercase">
                        <span aria-hidden>◌</span>
                        <span>En espera · Próximamente</span>
                      </span>
                      <p className="relative max-w-xs font-sans text-base font-medium text-surface/90">
                        Este proyecto se agregará próximamente
                      </p>
                      <p className="relative max-w-xs font-sans text-xs text-surface/60">
                        Espacio en preparación para documentar un nuevo proyecto.
                      </p>
                    </div>
                  ) : (
                    <div className="relative flex h-full w-full flex-col items-center justify-center gap-3 p-6 text-center">
                      {/* Degradado sutil estilo mockup */}
                      <div
                        aria-hidden
                        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_70%_55%,rgba(167,223,197,0.18),transparent_58%)]"
                      />
                      <span className="relative rounded-full border border-surface/25 bg-surface/10 px-3 py-1 font-mono text-[11px] font-bold tracking-[0.16em] text-sticker-yellow uppercase">
                        {activeProject.tabLabel} · PREVIEW
                      </span>
                      <p className="relative max-w-xs font-sans text-sm text-surface/70">
                        Espacio listo para la captura del proyecto
                      </p>
                      <code className="relative rounded bg-black/40 px-2.5 py-1 font-mono text-[11px] text-surface/60">
                        public/projects/{activeProject.id}.png
                      </code>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
