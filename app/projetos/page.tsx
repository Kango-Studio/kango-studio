import ProjectGallery from "../components/projetos/ProjectGallery";
import { pageMetadata } from "@/app/lib/seo";
import TestimonialSlider from "../components/TestimonialsSlider";
import ProjectCallToAction from "../components/projetos/ProjectCallToAction";
import ProjectsHero from "../components/projetos/ProjectsHero";

export const metadata = pageMetadata(
  "/projetos",
  "Projetos de sites, sistemas e aplicativos",
  "Explore sites, sistemas e landing pages e conheça a experiência dos clientes da Kango Studio.",
);

export default function Projetos() {
  return (
    <>
      <ProjectsHero />
      <ProjectGallery />
      <TestimonialSlider />
      <ProjectCallToAction />
    </>
  );
}
