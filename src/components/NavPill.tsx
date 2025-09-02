"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";

const ITEMS = [
  { id: "servicios", label: "Servicios" },
  { id: "trabajos",  label: "Trabajos"  },
  { id: "proceso",   label: "Proceso"   },
  { id: "about",     label: "Nosotros"  },
];

export default function NavPill() {
  const [open, setOpen] = useState(false);
  const [show, setShow] = useState(true);
  const [atTop, setAtTop] = useState(true);
  const [mounted, setMounted] = useState(false);
  const [active, setActive] = useState<string>("");

  const pillRef = useRef<HTMLDivElement>(null);
  const btnRef  = useRef<HTMLButtonElement>(null);
  const mobileRef = useRef<HTMLDivElement>(null);
  const lastY = useRef(0);

  useEffect(() => setMounted(true), []);

  // Mostrar/ocultar al hacer scroll
  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY || 0;
      setShow(y < lastY.current || y < 16);
      setAtTop(y < 8);
      lastY.current = y;
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // ARIA imperativa
  useEffect(() => {
    btnRef.current?.setAttribute("aria-expanded", open ? "true" : "false");
    mobileRef.current?.setAttribute("aria-hidden", open ? "false" : "true");
  }, [open]);

  // Click → “bajado” + scroll con offset (solo altura del nav)
  const go = (id: string) => (ev: React.MouseEvent) => {
    ev.preventDefault();
    pillRef.current?.classList.add("nav-bounce");
    setTimeout(() => pillRef.current?.classList.remove("nav-bounce"), 450);
    setOpen(false);
    setActive(id);

    const target = document.getElementById(id);
    if (!target) return; // si aún no existe la sección, solo resalta

    const navH = pillRef.current?.offsetHeight ?? 56;
    const top = target.getBoundingClientRect().top + window.scrollY - navH;
    window.scrollTo({ top: Math.max(0, top), behavior: "smooth" });
  };

  return (
    // ⬇️ sin gap: top-0
    <header className={`sticky top-0 z-50 transition-transform duration-500 ${show ? "translate-y-0" : "-translate-y-12"}`}>
      <nav className="max-w-6xl mx-auto px-3">
        <div
          ref={pillRef}
          className={[
            "mx-auto flex items-center justify-between gap-4 rounded-[2.5rem]",
            "px-5 md:px-8 h-14 border bg-[#1a1b1e]/70 backdrop-blur-xl",
            "shadow-[0_10px_50px_rgba(0,0,0,.35)] transition-all duration-300",
            atTop ? "border-white/10" : "border-white/20",
            "hover:-translate-y-[2px]",
            mounted ? "opacity-100 translate-y-0" : "opacity-0 translate-y-2",
          ].join(" ")}
        >
          <Link href="#hero" onClick={go("hero")} className="flex items-center gap-3">
            <span className="inline-flex h-7 w-7 rounded-md bg-gradient-to-br from-cyan-400 to-emerald-400 shadow-[0_10px_24px_rgba(16,185,129,.35)]" />
            <span className="font-extrabold tracking-tight">TEAM3</span>
          </Link>

          <ul className="hidden md:flex items-center gap-8 text-sm">
            {ITEMS.map(it => (
              <li key={it.id}>
                <a
                  href={`#${it.id}`}
                  onClick={go(it.id)}
                  className={[
                    "transition link-underline",
                    active === it.id ? "grad-link font-extrabold" : "hover:opacity-80",
                  ].join(" ")}
                >
                  {it.label}
                </a>
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-3">
            <Link
              href="#contact"
              onClick={go("contact")}
              className="hidden sm:inline-flex items-center justify-center rounded-full
                         border border-white/15 bg-white text-[#0f172a]
                         px-5 py-2.5 font-extrabold hover:bg-white/90 transition
                         shadow-[0_8px_28px_rgba(0,0,0,.25),inset_0_-2px_0_rgba(0,0,0,.15)]"
            >
              Contáctanos
            </Link>

            <button
              ref={btnRef}
              type="button"
              id="menuBtn"
              aria-haspopup="menu"
              aria-controls="mobileNav"
              aria-label={open ? "Cerrar menú" : "Abrir menú"}
              onClick={() => setOpen(v => !v)}
              className="sm:hidden p-2 rounded-full border border-white/15"
            >
              <span className="sr-only">{open ? "Cerrar menú" : "Abrir menú"}</span>
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <path d="M4 7h16M4 12h16M4 17h16" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
              </svg>
            </button>
          </div>
        </div>

        {/* Menú móvil */}
        <div
          id="mobileNav"
          ref={mobileRef}
          role="region"
          aria-labelledby="menuBtn"
          className={`sm:hidden overflow-hidden transition-[max-height] duration-500 ease-in-out ${open ? "max-h-96" : "max-h-0"}`}
        >
          <div className="mt-2 rounded-3xl border border-white/10 bg-[#1a1b1e]/80 backdrop-blur-xl px-5 py-3">
            {ITEMS.map(it => (
              <Link key={it.id} className="block py-2" href={`#${it.id}`} onClick={go(it.id)}>
                {it.label}
              </Link>
            ))}
            <Link
              className="mt-2 inline-flex items-center justify-center rounded-full
                         border border-white/15 bg-white text-[#0f172a]
                         px-5 py-2.5 font-extrabold hover:bg-white/90 transition
                         shadow-[0_8px_28px_rgba(0,0,0,.25),inset_0_-2px_0_rgba(0,0,0,.15)]"
              href="#contact"
              onClick={go("contact")}
            >
              Contáctanos
            </Link>
          </div>
        </div>
      </nav>
    </header>
  );
}
