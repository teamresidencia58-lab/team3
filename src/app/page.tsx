// src/app/page.tsx
import Hero from "../components/Hero";
import NineZoom from "../components/NineZoom";
import Mantras from "../components/Mantras";
import AudienceStripes from "../components/AudienceStripes";
import TransformStack from "../components/TransformStack";
import AboutTeam3 from "../components/AboutTeam3";

export default function Page() {
  return (
    <main className="space-y-[22vh]"> {/* Separación limpia entre secciones */}
      <Hero />
      <NineZoom />
      <Mantras />
      <AudienceStripes />
      <TransformStack />
      <AboutTeam3 /> {/* Cintas + About dentro de la misma sección */}
    </main>
  );
}
