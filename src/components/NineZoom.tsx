"use client";

import { useEffect, useMemo, useRef } from "react";

type Item = { src: string; alt?: string };

interface Props {
  centerSrc?: string;
  centerAlt?: string;
  tiles?: Item[]; // 8 alrededor
}

export default function NineZoom({
  centerSrc = "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=2400&q=80",
  centerAlt = "Proyecto central",
  tiles = [
    { src:"https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=2000&q=80", alt:"Dev workspace" },
    { src:"https://images.unsplash.com/photo-1469474968028-56623f02e42e?auto=format&fit=crop&w=2000&q=80", alt:"Bridge" },
    { src:"https://images.unsplash.com/photo-1557683316-973673baf926?auto=format&fit=crop&w=2000&q=80", alt:"Gradient" },
    { src:"https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=2000&q=80", alt:"Waterfall" },
    { src:"https://images.unsplash.com/photo-1516321497487-e288fb19713f?auto=format&fit=crop&w=2200&q=80", alt:"Desk" },
    { src:"https://images.unsplash.com/photo-1448932223592-d1fc686e76ea?auto=format&fit=crop&w=2000&q=80", alt:"Pencils" },
    { src:"https://images.unsplash.com/photo-1526304640581-d334cdbbf45e?auto=format&fit=crop&w=2000&q=80", alt:"Money" },
    { src:"https://images.unsplash.com/photo-1496307042754-b4aa456c4a2d?auto=format&fit=crop&w=2000&q=80", alt:"Bokeh" },
  ],
}: Props) {
  const cells = useMemo<Item[]>(
    () => [tiles[0], tiles[1], tiles[2], tiles[3], { src: centerSrc, alt: centerAlt }, tiles[4], tiles[5], tiles[6], tiles[7]],
    [tiles, centerSrc, centerAlt]
  );

  const rootRef = useRef<HTMLElement>(null);
  const scrollerRef = useRef<HTMLDivElement>(null);
  const gridRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = rootRef.current;
    const scroller = scrollerRef.current;
    const grid = gridRef.current;
    if (!root || !scroller || !grid) return;

    const reduce = window.matchMedia?.("(prefers-reduced-motion: reduce)")?.matches ?? false;

    const clamp = (n: number, a: number, b: number) => Math.min(Math.max(n, a), b);
    const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
    const smooth = (t: number) => t * t * (3 - 2 * t);

    const measureAndSetStart = () => {
      grid.style.setProperty("--scale", "1"); // mide en estado final
      const vw = window.innerWidth || 1;
      const vh = window.innerHeight || 1;
      const isMobile = window.matchMedia("(max-width:768px)").matches;

      const r = isMobile ? 4 / 3 : 16 / 9;   // aspecto de celdas
      const gap = isMobile ? 12 : 24;
      const gridWidth = Math.min(Math.max(vw * 0.92, 320), 1800); // mismo clamp que CSS

      const cellW = (gridWidth - gap * 2) / 3;
      const cellH = cellW / r;

      const sW = (vw * 0.985) / cellW;
      const sH = (vh * (isMobile ? 0.92 : 0.9)) / cellH;
      const start = clamp(Math.max(sW, sH), 1, 8);

      // apariencia de arranque
      grid.style.setProperty("--scale", String(start));
      grid.style.setProperty("--gap", isMobile ? "8px" : "10px");
      grid.style.setProperty("--radius", isMobile ? "18px" : "22px");
      grid.style.setProperty("--side-o", "0"); // periferia oculta al inicio
      return start;
    };

    let START = measureAndSetStart();
    if (reduce) return;

    const onScroll = () => {
      const rect = scroller.getBoundingClientRect();
      const vh = window.innerHeight || 1;
      const total = scroller.offsetHeight - vh;
      const walked = clamp(-rect.top, 0, total);
      const p = total > 0 ? walked / total : 0;
      const t = smooth(p);

      grid.style.setProperty("--scale", String(lerp(START, 1, t)));
      grid.style.setProperty("--gap", `${lerp(parseFloat(getComputedStyle(grid).getPropertyValue("--gap")) || 10, 24, t).toFixed(2)}px`);
      grid.style.setProperty("--radius", `${lerp(parseFloat(getComputedStyle(grid).getPropertyValue("--radius")) || 22, 20, t).toFixed(2)}px`);
      grid.style.setProperty("--side-o", String(clamp(lerp(0, 1, t * 1.15), 0, 1))); // muestra laterales antes de terminar
    };

    let ticking = false;
    const handle = () => {
      if (!ticking) {
        requestAnimationFrame(() => {
          onScroll();
          ticking = false;
        });
        ticking = true;
      }
    };

    onScroll();
    window.addEventListener("scroll", handle, { passive: true });
    window.addEventListener("resize", () => {
      START = measureAndSetStart();
      onScroll();
    });

    return () => {
      window.removeEventListener("scroll", handle);
      window.removeEventListener("resize", () => {});
    };
  }, []);

  return (
    <section
      id="trabajos"
      ref={rootRef}
      className="relative bg-[#121314] text-white"
      data-nine-zoom
    >
      <div ref={scrollerRef} data-scroller className="min-h-[260svh]">
        <div className="sticky top-0 h-[100svh] overflow-hidden flex items-center justify-center">
          <div ref={gridRef} data-grid className="grid3x3 will-change-transform">
            {cells.map((it, i) => {
              const isCenter = i === 4;
              const fb = i.toString();
              return (
                <figure
                  key={i}
                  className={`tile ${isCenter ? "is-center" : ""}`}
                  data-center={isCenter ? "true" : undefined}
                >
                  <img
                    src={it.src}
                    alt={it.alt ?? ""}
                    loading={isCenter ? "eager" : "lazy"}
                    decoding="async"
                    fetchPriority={isCenter ? "high" : "auto"}
                    data-fallback={fb}
                    onError={(e) => {
                      const el = e.currentTarget as HTMLImageElement;
                      el.onerror = null;
                      el.src = `https://picsum.photos/seed/${fb}/1600/1000`;
                    }}
                  />
                </figure>
              );
            })}
          </div>
        </div>
      </div>

      {/* Fondo TEAM3 sutil */}
      <div aria-hidden className="pointer-events-none absolute inset-0">
        <div className="absolute inset-0 opacity-[0.07] bg-grid-56" />
        <div className="absolute inset-0 bg-radials" />
        <div className="absolute inset-x-0 top-0 h-6 bg-gradient-to-b from-[#121314] to-transparent" />
        <div className="absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-[#121314] to-transparent" />
      </div>
    </section>
  );
}
