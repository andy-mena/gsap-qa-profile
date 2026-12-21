import { CONTACT } from "@/data/contact";

export default function Contact() {
  return (
    <section
      id="contacto"
      className="scroll-mt-20 bg-ink px-4 py-28 text-paper sm:px-8"
    >
      <div className="mx-auto max-w-5xl">
        <p className="font-mono text-sm font-bold uppercase text-chrome">
          [ 04 ] Contacto
        </p>
        <h2 className="mt-6 font-display text-[clamp(2.5rem,8vw,6rem)] uppercase leading-[0.95]">
          ¿Tienes un producto que probar?{" "}
          <span className="text-blood">Rompámoslo.</span>
        </h2>
        <div className="mt-10 flex flex-wrap items-center gap-4">
          <a
            href={`mailto:${CONTACT.email}?subject=Hola%20Andy`}
            className="inline-block border-3 border-paper bg-blood px-8 py-4 font-display text-xl uppercase text-paper transition-all duration-150 hover:-translate-x-1 hover:-translate-y-1 hover:shadow-[6px_6px_0_0_#f3efe7] active:translate-x-0 active:translate-y-0"
          >
            Escríbeme →
          </a>
          <a
            href={CONTACT.cvUrl}
            download={CONTACT.cvFileName}
            className="inline-block border-3 border-paper bg-transparent px-6 py-4 font-mono text-sm font-bold uppercase text-paper transition-all duration-150 hover:-translate-x-1 hover:-translate-y-1 hover:bg-chrome hover:text-ink hover:shadow-[6px_6px_0_0_#f3efe7]"
          >
            Descargar CV ↓
          </a>
        </div>
        <div className="mt-16 flex flex-col gap-4 font-mono text-sm uppercase sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-wrap items-center gap-6">
            <a
              href={`mailto:${CONTACT.email}`}
              className="underline decoration-blood decoration-2 underline-offset-4 hover:text-chrome"
            >
              {CONTACT.email}
            </a>
            <a
              href={`tel:${CONTACT.phone}`}
              className="underline decoration-chrome decoration-2 underline-offset-4 hover:text-chrome"
            >
              {CONTACT.phoneDisplay}
            </a>
          </div>
          <div className="flex gap-6">
            <a
              href={CONTACT.github}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-chrome"
            >
              GitHub ↗
            </a>
            <a
              href={CONTACT.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-chrome"
            >
              LinkedIn ↗
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
