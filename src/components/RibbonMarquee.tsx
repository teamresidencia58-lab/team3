"use client";

type Props = {
  itemsTop?: string[];
  itemsBottom?: string[];
  gapRem?: number;
  heightRem?: number;
  tiltTopDeg?: number;
  tiltBottomDeg?: number;
  speedTop?: number;
  speedBottom?: number;
  fixed?: boolean;
  fixedTop?: string;
  gradTop?: string;
  gradBottom?: string;
  className?: string;
  offsetY?: number;
};

export default function RibbonMarquee({
  itemsTop = ["NAMING","TAGLINES","WEBSITES","BRAND DESIGN","STRATEGY","SLOGANS","MATERIALS"],
  itemsBottom = ["TECH","FINANCE","LUXURY","ETC","REAL ESTATE","HEALTHCARE","EDTECH","SAAS"],
  gapRem = 3.2,                    // más espacio entre cintas
  heightRem = 4.2,                 // cintas un poco más altas
  tiltTopDeg = -5,                 // tilt más sutil
  tiltBottomDeg = -5,
  speedTop = 26,
  speedBottom = 30,
  fixed = false,
  fixedTop = "0px",
  gradTop = "from-sky-400 to-emerald-400",
  gradBottom = "from-emerald-400 to-sky-400",
  className,
  offsetY = 4,
}: Props) {
  const containerClass = [
    fixed ? "pointer-events-none fixed left-0 right-0 z-[35]" : "pointer-events-none relative z-[1]",
    className ?? "",
  ].join(" ");

  const style = fixed
    ? ({ top: fixedTop } as React.CSSProperties)
    : ({ marginTop: `${offsetY}rem` } as React.CSSProperties);

  return (
    <div className={containerClass} style={style}>
      <MarqueeRow
        items={itemsTop}
        gradient={gradTop}
        dir="left"
        heightRem={heightRem}
        tiltDeg={tiltTopDeg}
        speed={speedTop}
      />
      <div style={{ height: `${gapRem}rem` }} />
      <MarqueeRow
        items={itemsBottom}
        gradient={gradBottom}
        dir="right"
        heightRem={heightRem}
        tiltDeg={tiltBottomDeg}
        speed={speedBottom}
      />
    </div>
  );
}

function MarqueeRow({
  items,
  gradient,
  dir,
  heightRem,
  tiltDeg,
  speed,
}: {
  items: string[];
  gradient: string;
  dir: "left" | "right";
  heightRem: number;
  tiltDeg: number;
  speed: number;
}) {
  const loop = [...items, ...items];
  const animClass = dir === "left" ? "animate-marquee-left" : "animate-marquee-right";

  return (
    <div className="w-[140vw] -left-[20vw] mx-auto animate-sway"
         style={{ "--tilt": `${tiltDeg}deg` } as React.CSSProperties}>
      <div
        className={[
          "group pointer-events-auto rounded-lg border border-white/10",
          "bg-gradient-to-r shadow-[0_14px_50px_rgba(0,0,0,.22)]",
          gradient,
        ].join(" ")}
        style={{ height: `${heightRem}rem`, rotate: "var(--tilt)" }}
      >
        <div className="absolute inset-0 mask-fade-edges" />
        <div className="relative h-full flex items-center overflow-hidden">
          <ul
            className={[
              "flex items-center whitespace-nowrap will-change-transform w-[200%]",
              animClass,
              "group-hover:[animation-play-state:paused]",
            ].join(" ")}
            style={{ "--speed": `${speed}s` } as React.CSSProperties}
          >
            {loop.map((txt, i) => (
              <li
                key={`${txt}-${i}`}
                className="px-8 md:px-12 text-[clamp(1rem,2.6vw,2rem)] font-extrabold uppercase tracking-wide text-[#0a1626]"
              >
                {txt}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
