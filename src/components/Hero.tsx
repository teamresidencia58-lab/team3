"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import NavPill from "../components/NavPill";

export default function Hero() {
  const leftRef = useRef<HTMLHeadingElement>(null);
  const rightRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const reduce = window.matchMedia?.("(prefers-reduced-motion: reduce)")?.matches;

    const paintVertical = (el: HTMLElement, delay = 0) => {
      el.style.transition =
        `background-size 2.6s cubic-bezier(.16,.84,.36,1) ${delay}s,
         opacity 1.6s cubic-bezier(.2,.7,.2,1) ${delay + 0.1}s,
         transform 1.6s cubic-bezier(.2,.7,.2,1) ${delay + 0.1}s`;
      requestAnimationFrame(() => {
        el.style.opacity = "1";
        el.style.transform = "translateY(0)";
        (el as any).style.backgroundSize = "100% 100%";
      });
    };

    if (reduce) {
      if (leftRef.current) {
        leftRef.current.style.backgroundSize = "100% 100%";
        leftRef.current.style.opacity = "1";
        leftRef.current.style.transform = "none";
      }
      if (rightRef.current) {
        rightRef.current.style.opacity = "1";
        rightRef.current.style.transform = "none";
      }
      return;
    }

    const hero = document.getElementById("hero");
    if (!hero) return;

    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) {
          if (leftRef.current) paintVertical(leftRef.current, .15);
          if (rightRef.current) {
            setTimeout(() => {
              rightRef.current!.style.transition =
                "opacity 1.8s cubic-bezier(.2,.7,.2,1), transform 1.8s cubic-bezier(.2,.7,.2,1)";
              rightRef.current!.style.opacity = "1";
              rightRef.current!.style.transform = "translateY(0)";
            }, 1000);
          }
          io.disconnect();
        }
      });
    }, { threshold: 0.45 });

    io.observe(hero);
    return () => io.disconnect();
  }, []);

  return (
    <section id="hero" className="relative overflow-hidden min-h-[100svh] text-white bg-[#121314]">
      {/* Nav dentro del hero */}
      <NavPill />

      {/* Fondo: malla + viñetas */}
      <div aria-hidden className="pointer-events-none absolute inset-0">
        <div className="absolute inset-0 opacity-[0.07] bg-grid-56" />
        <div className="absolute inset-0 bg-radials" />
        {/* velito superior para borrar cualquier costura visual */}
        <div className="absolute inset-x-0 top-0 h-6 bg-gradient-to-b from-[#121314] to-transparent" />
        {/* degradé inferior existente */}
        <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-[#121314] to-transparent" />
      </div>

      {/* Contenido */}
      <div className="container max-w-7xl mx-auto px-4 md:px-6 pt-10 md:pt-14 pb-16
                      grid lg:grid-cols-2 gap-12 items-center min-h-[calc(100svh-5rem)]">
        {/* IZQUIERDA */}
        <div className="select-none leading-none min-w-0">
          <h1
            ref={leftRef}
            className="font-extrabold uppercase tracking-[-.02em] grad-text-vert drop-shadow-[0_18px_60px_rgba(0,0,0,.45)]
                       text-[clamp(3rem,11vw,12.5rem)] md:text-[clamp(3.5rem,10.5vw,12rem)] lh-88"
          >
            TEAM3<br/>DESIGN
          </h1>
        </div>

        {/* DERECHA */}
        <div ref={rightRef} className="max-w-xl lg:ml-auto opacity-0 translate-y-8">
          <h2 className="font-extrabold uppercase tracking-[-.02em]
                         text-[clamp(1.9rem,4vw,3.2rem)] leading-[1.06]">
            SOFTWARE QUE LA<br/>GENTE AMA USAR
          </h2>
          <p className="mt-5 text-zinc-300 text-lg leading-7">
            Diseñamos y construimos productos de software de alto impacto:
            UI/UX, web & cloud, performance real y mensajes que convierten.
            Tu tecnología, con calidad premium.
          </p>
          <div className="mt-8 flex items-center gap-3">
            <Link href="#contact" className="inline-flex items-center justify-center rounded-full
                       border border-white/15 bg-white text-[#0f172a]
                       px-7 py-3 font-extrabold hover:bg-white/90 transition
                       shadow-[0_6px_24px_rgba(0,0,0,.25),inset_0_-2px_0_rgba(0,0,0,.18)]">
              CONTÁCTANOS
            </Link>
            <Link href="#trabajos" className="inline-flex items-center rounded-full px-6 py-3
                       border border-white/15 hover:bg-white/5 transition">
              Ver trabajos
            </Link>
          </div>
        </div>
      </div>

      {/* Scroll cue: vertical centrado */}
      <div className="hidden md:flex absolute left-1/2 -translate-x-1/2 bottom-8 items-center gap-3 text-sm text-zinc-300">
        <span className="tracking-widest">SCROLL</span>
        <span className="relative inline-flex items-center justify-center w-5 h-9 rounded-full border border-white/20">
          <span className="absolute top-1 w-1 h-2 rounded-full bg-emerald-400 animate-scrollDot" />
        </span>
      </div>
    </section>
  );
}
