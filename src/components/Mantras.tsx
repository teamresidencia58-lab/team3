"use client";

import { useEffect, useRef } from "react";

export interface MantrasProps {
  eyebrow?: string;
  steps?: string[];       // 3 frases
  finalLines?: string[];  // párrafos del bloque final
  finalCTA?: string;
}

export default function Mantras({
  eyebrow = "TEAM3",
  steps = [
    "PRODUCTOS DIGITALES QUE LA GENTE AMA",
    "DISEÑO + ENGINEERING CON CALIDAD PREMIUM",
    "LANZAMOS RÁPIDO, ESCALAMOS SEGURO",
  ],
  finalLines = [
    "OFRECES ALGO PODEROSO.",
    "LAS PERSONAS MERECEN DESCUBRIRLO.",
    "NO LOS DETENGAS CON UNA IMAGEN O EXPERIENCIA MEDIOCRE.",
  ],
  finalCTA = "UNA MARCA Y UN SOFTWARE QUE TE CONVIERTAN EN SU PRIMERA OPCIÓN",
}: MantrasProps) {
  const safeSteps = steps.slice(0, 3);
  while (safeSteps.length < 3) safeSteps.push(safeSteps[safeSteps.length - 1] ?? "");

  const scrollerRef = useRef<HTMLDivElement>(null);
  const eyebrowRef = useRef<HTMLParagraphElement>(null);
  const headlineRef = useRef<HTMLHeadingElement>(null);
  const finalRef = useRef<HTMLDivElement>(null);
  const scrimRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const scroller = scrollerRef.current;
    const eyebrowEl = eyebrowRef.current;
    const headlineEl = headlineRef.current;
    const finalEl = finalRef.current;
    const scrimEl = scrimRef.current;
    if (!scroller || !headlineEl || !finalEl || !scrimEl) return;

    const reduce = window.matchMedia?.("(prefers-reduced-motion: reduce)")?.matches ?? false;
    const clamp = (n: number, a: number, b: number) => Math.min(Math.max(n, a), b);
    const smooth = (t: number) => t * t * (3 - 2 * t);

    let currentIdx = -1;
    let inited = false;

    const setHeadline = (idx: number, instant = false) => {
      if (idx === currentIdx && inited) return;
      currentIdx = idx;

      if (instant || !inited) {
        headlineEl.style.transition = "none";
        headlineEl.textContent = safeSteps[idx] || "";
        headlineEl.style.opacity = "1";
        headlineEl.style.transform = "translateY(0) scale(1)";
      } else {
        headlineEl.style.transition = "opacity .42s ease, transform .6s cubic-bezier(.2,.7,.2,1)";
        headlineEl.style.opacity = "0";
        headlineEl.style.transform = "translateY(12px) scale(.985)";
        window.setTimeout(() => {
          headlineEl.textContent = safeSteps[idx] || "";
          headlineEl.style.opacity = "1";
          headlineEl.style.transform = "translateY(0) scale(1)";
        }, 250);
      }
    };

    const onScroll = () => {
      const rect = scroller.getBoundingClientRect();
      const vh = window.innerHeight || 1;
      const total = Math.max(1, scroller.offsetHeight - vh);
      const walked = clamp(-rect.top, 0, total);
      const p = walked / total; // 0..1

      // 0..0.25..0.5..0.75 = steps ; 0.75..1 = final
      const segIdx = p < 0.75 ? Math.min(2, Math.floor(p / 0.25)) : 2;
      if (!inited) { setHeadline(0, true); inited = true; }

      if (p < 0.75) {
        setHeadline(segIdx);

        // eyebrow visible
        if (eyebrowEl) {
          eyebrowEl.style.transition = "opacity .42s ease";
          eyebrowEl.style.opacity = "1";
        }

        // final oculto/borroso
        finalEl.style.opacity = "0";
        finalEl.style.pointerEvents = "none";
        finalEl.style.filter = "blur(8px)";
        // sin scrim
        scrimEl.style.opacity = "0";

        // parallax dentro del tramo activo
        const segStart = segIdx * 0.25;
        const segT = clamp((p - segStart) / 0.25, 0, 1);
        const eased = smooth(segT);
        const ty = (1 - eased) * 8; // 8px → 0
        const sc = 0.985 + eased * 0.015;
        headlineEl.style.transform = `translateY(${ty}px) scale(${sc})`;
      } else {
        // crossfade más limpio:
        // 0.68→0.80 sube un scrim (velo) para que no se vea ghosting
        const veilIn = clamp((p - 0.68) / 0.12, 0, 1);   // sube
        const veilOut = clamp((p - 0.92) / 0.06, 0, 1);  // baja ya casi al final
        const veil = (1 - veilOut) * veilIn * 0.45;      // 45% máx
        scrimEl.style.opacity = String(veil);

        // final entra con blur y se enfoca al final
        const t = clamp((p - 0.74) / 0.22, 0, 1);
        const eased = smooth(t);
        finalEl.style.opacity = String(eased);
        finalEl.style.pointerEvents = eased > 0.02 ? "auto" : "none";
        finalEl.style.filter = `blur(${(1 - eased) * 6}px)`;

        // headline y eyebrow se desvanecen
        headlineEl.style.transition = "opacity .42s ease";
        headlineEl.style.opacity = String(1 - eased);
        if (eyebrowEl) {
          eyebrowEl.style.transition = "opacity .5s ease";
          eyebrowEl.style.opacity = String(1 - eased);
        }
      }
    };

    if (reduce) {
      if (eyebrowEl) eyebrowEl.style.opacity = "0";
      finalEl.style.opacity = "1";
      finalEl.style.pointerEvents = "auto";
      finalEl.style.filter = "none";
      scrimEl.style.opacity = "0";
      headlineEl.style.opacity = "0";
      return;
    }

    let ticking = false;
    const handler = () => {
      if (!ticking) {
        requestAnimationFrame(() => { onScroll(); ticking = false; });
        ticking = true;
      }
    };

    onScroll();
    window.addEventListener("scroll", handler, { passive: true });
    window.addEventListener("resize", handler);
    return () => {
      window.removeEventListener("scroll", handler);
      window.removeEventListener("resize", handler);
    };
  }, [safeSteps.join("|")]);

  return (
    <section id="proceso" className="relative bg-[#111213] text-white" aria-label="Proceso TEAM3">
      <div ref={scrollerRef} className="min-h-[360svh]">
        <div className="sticky top-0 h-[100svh]">
          <div className="h-full max-w-[120rem] mx-auto px-6 flex items-center justify-center">
            {/* Paso 1–3 */}
            <div className="absolute inset-0 z-20 flex flex-col items-center justify-center text-center">
              <p
                ref={eyebrowRef}
                className="uppercase tracking-[.28em] font-black select-none
                           bg-gradient-to-r from-cyan-400 to-emerald-400 bg-clip-text text-transparent
                           text-[clamp(1rem,2vw,1.4rem)]"
              >
                {eyebrow}
              </p>

              <h1
                ref={headlineRef}
                className="mt-6 font-extrabold uppercase tracking-[-.02em] balance
                           text-[clamp(2rem,6.5vw,5.6rem)] leading-[1.04]
                           will-change-transform drop-shadow-[0_4px_18px_rgba(0,0,0,.55)]"
              >
                {safeSteps[0]}
              </h1>
            </div>

            {/* Scrim: entre steps y final */}
            <div
              ref={scrimRef}
              className="absolute inset-0 z-[15] bg-[#111213]"
              style={{ opacity: 0, pointerEvents: "none", transition: "opacity .35s ease" }}
              aria-hidden
            />

            {/* Bloque final */}
            <div
              ref={finalRef}
              className="absolute inset-0 z-10 flex flex-col items-center justify-center text-center opacity-0 pointer-events-none"
              style={{ filter: "blur(8px)", transition: "filter .5s ease" }}
            >
              <div className="max-w-[72rem] space-y-4">
                {finalLines.map((l, i) => (
                  <p key={i} className="balance text-[clamp(1.15rem,3vw,2.9rem)] font-extrabold leading-[1.12]">
                    {l}
                  </p>
                ))}
              </div>
              <h2
                className="mt-10 font-extrabold uppercase tracking-[-.02em] balance
                           text-[clamp(2.2rem,6.8vw,6rem)] leading-[1.04]
                           bg-gradient-to-r from-sky-500 to-emerald-500 bg-clip-text text-transparent
                           drop-shadow-[0_4px_18px_rgba(0,0,0,.44)]"
              >
                {finalCTA}
              </h2>
            </div>
          </div>
        </div>
      </div>

      {/* Fondo sutil */}
      <div aria-hidden className="pointer-events-none absolute inset-0">
        <div className="absolute inset-0 opacity-[0.07] bg-grid-56" />
        <div className="absolute inset-0 bg-radials" />
        <div className="absolute inset-0 bg-[linear-gradient(120deg,#ffffff08,transparent_40%)]" />
        <div className="absolute inset-x-0 top-0 h-6 bg-gradient-to-b from-[#111213] to-transparent" />
        <div className="absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-[#111213] to-transparent" />
      </div>
    </section>
  );
}
