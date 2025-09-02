"use client";

import RibbonMarquee from "../components/RibbonMarquee";
import Link from "next/link";

export default function AboutTeam3() {
  return (
    <section id="about" className="relative bg-[#121314] text-white py-24 md:py-28 overflow-hidden">
      
      {/* Cintas arriba */}
      <RibbonMarquee
        itemsTop={[
          "UI/UX","WEB APPS","BRANDING","CLOUD","PERFORMANCE","A/B TESTING","MICROCOPY","ACCESSIBILITY"
        ]}
        itemsBottom={[
          "STARTUPS","FINTECH","SaaS","EDTECH","E-COMMERCE","HEALTHCARE","B2B","GROWTH"
        ]}
        gradTop="from-sky-400 to-emerald-400"
        gradBottom="from-emerald-400 to-sky-400"
        offsetY={0}
        className=""
        gapRem={2.6}
        heightRem={4.2}
        speedTop={25}
        speedBottom={29}
        tiltTopDeg={-5}
        tiltBottomDeg={-5}
        fixed={false}
      />

      {/* 👇 Más espacio entre cintas y contenido */}
      <div className="h-32 md:h-44 lg:h-52" aria-hidden />

      {/* Contenido About */}
      <div className="relative z-[2] max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-14">
        {/* Izquierda */}
        <div>
          <span className="inline-flex items-center gap-2 rounded-full border border-white/15 px-3 py-1 text-xs uppercase tracking-[.22em] text-white/80">
            ● About Us
          </span>
          <h2 className="mt-6 font-extrabold uppercase leading-[1.05] tracking-tight
                         text-[clamp(2.4rem,6vw,4.8rem)]">
            Hacemos que lo mejor de tu marca<br/> se vea aún mejor
          </h2>
        </div>

        {/* Derecha */}
        <div className="max-w-xl md:ml-auto space-y-5">
          <p className="text-zinc-200 text-lg leading-8">
            En <strong>TEAM3</strong> combinamos <em>diseño</em> y <em>engineering</em>
            para crear productos y sitios premium: UI/UX clara,
            web & cloud de alto rendimiento y mensajes que convierten.
          </p>
          <p className="text-zinc-300">
            Trabajamos como partners: lanzamos rápido, medimos, iteramos y escalamos
            sin deuda técnica. Cuidamos los microdetalles — performance real, accesibilidad,
            copywriting y transiciones— para que tu experiencia destaque.
          </p>

          <div className="pt-6 flex flex-wrap items-center gap-4">
            <Link
              href="#trabajos"
              className="inline-flex items-center justify-center rounded-full
                         border border-white/15 bg-white text-[#0f172a]
                         px-7 py-3.5 font-bold text-base hover:bg-white/90 transition
                         shadow-[0_10px_30px_rgba(0,0,0,.25),inset_0_-2px_0_rgba(0,0,0,.12)]"
            >
              Ver nuestro trabajo
            </Link>
            <Link
              href="#contact"
              className="inline-flex items-center rounded-full px-7 py-3.5 text-base
                         border border-white/15 hover:bg-white/5 transition"
            >
              Contáctanos
            </Link>
          </div>
        </div>
      </div>

      {/* Luces sutiles */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute top-[-10%] left-[12%] w-[28rem] h-[28rem] bg-cyan-500/10 blur-3xl rounded-full" />
        <div className="absolute bottom-[-10%] right-[10%] w-[36rem] h-[36rem] bg-emerald-500/10 blur-3xl rounded-full" />
      </div>
    </section>
  );
}
