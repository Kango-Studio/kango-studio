import { pageMetadata } from "@/app/lib/seo";
import TestimonialSlider from "../components/TestimonialsSlider";
import ProjectCallToAction from "../components/projetos/ProjectCallToAction";
import ProjectsHero from "../components/projetos/ProjectsHero";

export const metadata = pageMetadata(
  "/projetos",
  "Projetos de sites, sistemas e aplicativos",
  "Leia os depoimentos de clientes da Kango Studio sobre o desenvolvimento de seus sites e plataformas digitais.",
);

export default function Projetos() {
  return (
    <>
      <ProjectsHero />
      <TestimonialSlider />
      <ProjectCallToAction />
    </>
  );
}
