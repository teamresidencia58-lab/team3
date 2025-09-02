"use client";

import { useEffect, useRef } from "react";

type Stripe = {
  eyebrow?: string;
  title: string;
  copy: string;
  cta?: { label: string; href: string };
  image: { src: string; alt?: string };
};

interface Props {
  id?: string;
  items?: Stripe[];
}

export default function AudienceStripes({
  id = "audiencias",
  items = [
    {
      eyebrow: "PARA MARCAS LÍDERES",
      title: "ERES UNA MARCA LÍDER EN TU INDUSTRIA",
      copy:
        "Estás tan ocupado entregando resultados de primer nivel que tu marca o sitio se quedó atrás —o no has tenido tiempo de crearlos como se merecen.",
      cta: { label: "Cambiémoslo", href: "#contact" },
      image: {
        src: "https://images.unsplash.com/photo-1557800636-894a64c1696f?q=80&w=2400&auto=format&fit=crop",
        alt: "Edificio de vidrio moderno",
      },
    },
    {
      eyebrow: "PARA EQUIPOS EN CRECIMIENTO",
      title: "TE MUEVES RÁPIDO HACIA EL SIGUIENTE NIVEL",
      copy:
        "Necesitas (y mereces) una actualización grande: marca y web con nivel enterprise para impresionar clientes top y cerrar tratos más grandes.",
      cta: { label: "Quiero ir en grande", href: "#contact" },
      image: {
        src: "https://images.unsplash.com/photo-1557800636-894a64c1696f?q=80&w=2400&auto=format&fit=crop",
        alt: "Reunión de ejecutivos revisando métricas",
      },
    },
    {
      eyebrow: "PARA QUIENES PASAN DESAPERCIBIDOS",
      title: "ERES EL MEJOR SECRETO DE TU INDUSTRIA",
      copy:
        "Sorprendes a cada cliente y recibes referidos, pero sabes que puedes crecer más con una marca y un sitio que reflejen tu reputación real.",
      cta: { label: "Hablemos", href: "#contact" },
      image: {
        src: "https://images.unsplash.com/photo-1521791136064-7986c2920216?q=80&w=2400&auto=format&fit=crop",
        alt: "Ejecutivo mirando por la ventana de una oficina",
      },
    },
  ],
}: Props) {
  const rootRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    const prefersReduce =
      window.matchMedia?.("(prefers-reduced-motion: reduce)")?.matches ?? false;

    const els = Array.from(root.querySelectorAll<HTMLElement>("[data-reveal]"));
    if (prefersReduce) {
      els.forEach((el) => el.classList.add("is-visible"));
      return;
    }

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("is-visible");
            io.unobserve(e.target);
          }
        });
      },
      { threshold: 0.18 }
    );

    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  return (
    <section
      id={id}
      ref={rootRef}
      className="relative bg-[#121314] py-24 md:py-32"
      aria-label="Casos tipo de clientes TEAM3"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-8 space-y-24 md:space-y-36">
        {items.map((it, i) => {
          const reverse = i % 2 === 1; // alterna imagen-texto
          const titleId = `${id}-title-${i}`;

          return (
            <article
              key={i}
              className="grid md:grid-cols-2 gap-10 md:gap-14 items-center"
              aria-labelledby={titleId}
            >
              {/* Imagen */}
              <div
                className={[
                  "reveal",
                  reverse ? "md:order-2" : "",
                  reverse ? "reveal-right" : "reveal-left",
                ].join(" ")}
                data-reveal
              >
                <figure className="relative rounded-3xl overflow-hidden ring-1 ring-white/10 shadow-[0_30px_80px_rgba(0,0,0,.35)]">
                  <img
                    src={it.image.src}
                    alt={it.image.alt ?? ""}
                    loading={i === 0 ? "eager" : "lazy"}
                    decoding="async"
                    className="block w-full h-full object-cover aspect-[16/11] md:aspect-[16/10]"
                  />
                </figure>
              </div>

              {/* Texto */}
              <div
                className={[
                  "reveal",
                  reverse ? "" : "md:order-2",
                  "reveal-up",
                ].join(" ")}
                data-reveal
              >
                {it.eyebrow && (
                  <p className="uppercase tracking-[.22em] font-black text-[.9rem] bg-gradient-to-r from-cyan-400 to-emerald-400 bg-clip-text text-transparent">
                    {it.eyebrow}
                  </p>
                )}

                <h2
                  id={titleId}
                  className="mt-3 font-extrabold uppercase tracking-[-.02em] text-[clamp(1.9rem,5.8vw,3.8rem)] leading-[1.06] balance"
                >
                  {it.title}
                </h2>

                <p className="mt-5 text-zinc-300 text-[1.05rem] leading-7 pretty">
                  {it.copy}
                </p>

                {it.cta && (
                  <a
                    href={it.cta.href}
                    className="mt-8 inline-flex items-center justify-center rounded-full
                               border border-white/15 bg-white text-[#0f172a]
                               px-6 py-3 font-extrabold hover:bg-white/90 transition
                               shadow-[0_8px_28px_rgba(0,0,0,.25),inset_0_-2px_0_rgba(0,0,0,.12)]"
                  >
                    {it.cta.label}
                    <svg
                      className="ml-2"
                      width="16"
                      height="16"
                      viewBox="0 0 24 24"
                      fill="none"
                      aria-hidden="true"
                    >
                      <path
                        d="M5 12h14M13 5l7 7-7 7"
                        stroke="currentColor"
                        strokeWidth="1.8"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </a>
                )}
              </div>
            </article>
          );
        })}
      </div>

      {/* Fondo sutil para cohesión con el resto */}
      <div aria-hidden className="pointer-events-none absolute inset-0">
        <div className="absolute inset-0 opacity-[0.07] bg-grid-56" />
        <div className="absolute inset-0 bg-radials" />
        <div className="absolute inset-x-0 top-0 h-8 bg-gradient-to-b from-[#121314] to-transparent" />
        <div className="absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-[#121314] to-transparent" />
      </div>
    </section>
  );
}
