import { pageMetadata } from "@/app/lib/seo";
import ProjectCallToAction from "../components/projetos/ProjectCallToAction";
import ProjectsHero from "../components/projetos/ProjectsHero";

export const metadata = pageMetadata(
  "/projetos",
  "Projetos de sites, sistemas e aplicativos",
  "Converse com a Kango Studio sobre seu projeto e solicite exemplos de sites, sistemas e aplicativos pelo WhatsApp.",
);

export default function Projetos() {
  return (
    <>
      <ProjectsHero />
      <ProjectCallToAction />
    </>
  );
}
