import { pageMetadata } from "@/app/lib/seo";
import AboutEssence from "../components/sobre/AboutEssence";
import AboutHero from "../components/sobre/AboutHero";
import TeamManifestoSection from "../components/sobre/TeamManifestoSection";
import Timeline from "../components/sobre/Timeline";

export const metadata = pageMetadata(
  "/sobre",
  "Conheça a equipe de desenvolvimento",
  "Conheça a equipe da Kango Studio e veja como trabalhamos no design e no desenvolvimento de sites, sistemas e aplicativos.",
);

export default function Sobre() {
  return (
    <>
      <AboutHero />
      <AboutEssence />
      <Timeline />
      <TeamManifestoSection />
    </>
  );
}

