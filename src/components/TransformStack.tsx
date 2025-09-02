"use client";

import { useEffect, useRef, useState } from "react";

type Card = {
  eyebrow?: string;
  title: string;
  copy: string;
  cta?: { label: string; href: string };
};

interface Props {
  id?: string;
  heading?: string;
  cards?: Card[];

  deckOffsetRem?: number;

  headingOffsetRem?: number;

  showProgress?: boolean;
}

const clamp = (n: number, a: number, b: number) => Math.min(Math.max(n, a), b);

export default function TransformDeck({
  id = "transformacion",
  heading = "ESTÁS LISTO PARA UNA TRANSFORMACIÓN TEAM3",
  cards = [
    {
      eyebrow: "BRANDING + UI",
      title: "DISEÑO ATRACTIVO Y CONTUNDENTE",
      copy:
        "Nada de plantillas. Creamos logotipo, sistema visual y UI personalizadas que conectan con tu audiencia y elevan tu percepción.",
    },
    {
      eyebrow: "ENGINEERING",
      title: "OPTIMIZACIÓN TÉCNICA REAL",
      copy:
        "Webs rápidas, accesibles y preparadas para SEO. Arquitectura limpia, bundling fino y métricas Core Web Vitals en verde.",
    },
    {
      eyebrow: "PRODUCT",
      title: "LANZAMOS RÁPIDO, ESCALAMOS SEGURO",
      copy:
        "MVP en semanas, iteración continua y feature flags. Infra lista para crecer sin sorpresas y sin deuda técnica innecesaria.",
    },
    {
      eyebrow: "PARTNERSHIP",
      title: "OBSESIÓN POR EL DETALLE",
      copy:
        "No queremos clientes conformes. Queremos fans. Pulimos microcopys, transiciones y performance hasta que brille.",
      cta: { label: "VER NUESTRO TRABAJO", href: "#trabajos" },
    },
  ],
  deckOffsetRem = 10,
  headingOffsetRem = 12,
  showProgress = true,
}: Props) {
  const scrollerRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [progress, setProgress] = useState(0);

  // --------- SCROLL -> tarjeta activa + progreso ----------
  useEffect(() => {
    const el = scrollerRef.current;
    if (!el) return;

    const reduce =
      window.matchMedia?.("(prefers-reduced-motion: reduce)")?.matches ?? false;
    let ticking = false;

    const calc = () => {
      const rect = el.getBoundingClientRect();
      const vh = window.innerHeight || 1;
      const total = Math.max(1, el.offsetHeight - vh);
      const walked = clamp(-rect.top, 0, total);
      const p = walked / total; // 0..1

      // índice activo
      const seg = 1 / cards.length;
      const idx = clamp(Math.floor(p / seg), 0, cards.length - 1);
      setActiveIndex(idx);

      if (!reduce) setProgress(p);
    };

    calc();
    const onScroll = () => {
      if (!ticking) {
        requestAnimationFrame(() => {
          calc();
          ticking = false;
        });
        ticking = true;
      }
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [cards.length]);

  const deckOffset = `${deckOffsetRem}rem`;
  const headingOffset = `${headingOffsetRem}rem`;

  return (
    <section
      id={id}
      className="relative bg-[#121314] text-white py-20 md:py-28"
      aria-label="Transformación TEAM3"
    >
      {/* Altura total: suficientemente larga pero sin perder las cards */}
      <div ref={scrollerRef} className="h-[360svh] md:h-[380svh]">
        <div className="sticky top-0 h-[100svh] flex flex-col">

          {/* TÍTULO (más abajo) */}
          <div className="w-full max-w-7xl mx-auto px-6 md:px-8" style={{ marginTop: headingOffset }}>
            <h2 className="font-extrabold uppercase tracking-[-.02em] text-[clamp(2.6rem,7.8vw,5.2rem)] leading-[1.06] text-center">
              <span className="bg-gradient-to-r from-sky-400 to-emerald-400 bg-clip-text text-transparent drop-shadow-[0_6px_28px_rgba(16,185,129,.12)]">
                {heading}
              </span>
            </h2>
          </div>

          {/* BARAJA APILADA (visible inmediatamente) */}
          <div
            className="flex-1 w-full flex items-start justify-center px-6 pb-8"
            style={{ marginTop: deckOffset }}
          >
            <div className="relative w-full max-w-5xl h-[560px] sm:h-[640px]">
              {cards.map((card, index) => {
                const position = index - activeIndex; // - pasadas | 0 activa | + siguientes

                // Fan afinado
                const baseY = 128;
                const stepY = 92;
                const alt = (index % 2 ? 1 : -1);

                let y = 0;
                let rot = 0;
                let scale = 0.97;
                let opacity = 0.22;
                let blur = 0.8;
                let z = 12;

                if (position < 0) {
                  y = -110 + position * 36;
                  rot = alt * position * 1.4;
                  scale = 0.95;
                  opacity = 0.12;
                  blur = 1.1;
                  z = 4 + position;
                } else if (position === 0) {
                  y = 0;
                  rot = 0;
                  scale = 1;
                  opacity = 1;
                  blur = 0;
                  z = 90;
                } else {
                  y = baseY + (position - 1) * stepY;
                  rot = alt * Math.min(position, 2) * 2;
                  scale = 1 - Math.min(position, 3) * 0.018;
                  opacity = clamp(1 - 0.23 * position, 0.3, 0.9);
                  blur = position > 2 ? 0.9 : 0.3;
                  z = 70 - position * 10;
                }

                return (
                  <div
                    key={index}
                    className="absolute top-0 left-1/2 w-full max-w-4xl rounded-[26px]
                               bg-[#17181b]/95 ring-1 ring-white/10 backdrop-blur-[2px]
                               shadow-[0_40px_140px_rgba(0,0,0,.34)]
                               transition-[transform,opacity,filter] duration-500 ease-out
                               will-change-[transform,opacity,filter] overflow-hidden"
                    style={{
                      transform: `translateX(-50%) translateY(${y}px) rotate(${rot}deg) scale(${scale})`,
                      opacity,
                      filter: `blur(${blur}px)`,
                      zIndex: z,
                    }}
                    aria-label={card.title}
                  >
                    {/* Glow sutil */}
                    <div
                      aria-hidden
                      className="absolute -inset-10 rounded-[30px]
                                 bg-[radial-gradient(42%_36%_at_50%_38%,rgba(34,211,238,.16),transparent_60%),radial-gradient(40%_34%_at_58%_58%,rgba(16,185,129,.14),transparent_64%)] blur-2xl pointer-events-none"
                      style={{ opacity: opacity > 0.65 ? 0.25 : 0.12 }}
                    />

                    {/* Contenido tarjeta */}
                    <div className="relative p-8 md:p-10">
                      {card.eyebrow && (
                        <p className="uppercase tracking-[.22em] font-black text-[.92rem]
                                     bg-gradient-to-r from-cyan-400 to-emerald-400 bg-clip-text text-transparent">
                          {card.eyebrow}
                        </p>
                      )}

                      <h3 className="mt-2 font-extrabold uppercase tracking-[-.02em]
                                     text-[clamp(1.3rem,4vw,2.1rem)] leading-[1.12]">
                        {card.title}
                      </h3>

                      <p className="mt-4 text-zinc-300 text-[1.05rem] leading-7">
                        {card.copy}
                      </p>

                      {card.cta && (
                        <a
                          href={card.cta.href}
                          className="mt-7 inline-flex items-center justify-center rounded-full
                                     border border-white/15 bg-white text-[#0f172a]
                                     px-5 py-2.5 font-extrabold hover:bg-white/90 transition
                                     shadow-[0_8px_28px_rgba(0,0,0,.25),inset_0_-2px_0_rgba(0,0,0,.12)]"
                        >
                          {card.cta.label}
                          <svg className="ml-2" width="16" height="16" viewBox="0 0 24 24" aria-hidden="true">
                            <path d="M14 5l7 7-7 7M21 12H3" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                          </svg>
                        </a>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Fondito y viñetas sutiles */}
          <div aria-hidden className="pointer-events-none absolute inset-0">
            <div className="absolute inset-0 opacity-[0.05] bg-grid-56" />
            <div className="absolute inset-0 bg-radials" />
            <div className="absolute inset-x-0 top-0 h-12 bg-gradient-to-b from-[#121314] to-transparent" />
            <div className="absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-[#121314] to-transparent" />
          </div>

          {/* Barra de progreso */}
          {showProgress && (
            <div className="absolute left-1/2 -translate-x-1/2 bottom-6 w-[min(92%,56rem)] h-[6px] rounded-full bg-white/10 overflow-hidden">
              <div
                className="h-full bg-gradient-to-r from-sky-400 to-emerald-400 transition-[width] duration-200"
                style={{ width: `${Math.round(progress * 100)}%` }}
                aria-hidden
              />
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
