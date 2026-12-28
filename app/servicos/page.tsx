import { pageMetadata } from "@/app/lib/seo";
import ServicesCTA from "../components/servicos/ServicesCTA";
import ServicesFeatures from "../components/servicos/ServicesFeatures";
import ServicesHero from "../components/servicos/ServicesHero";
import ProjectQuote from "../components/servicos/ProjectQuote";
import ServiceProcess from "../components/servicos/ServicesProcess";
import TestimonialSlider from "../components/TestimonialsSlider";

export const metadata = pageMetadata(
  "/servicos",
  "Desenvolvimento de sites, sistemas e apps",
  "Conheça nossos sites, landing pages, sistemas e aplicativos. Escolha os serviços que sua empresa precisa e peça um orçamento personalizado pelo WhatsApp.",
);

export default function Servicos() {
  return (
    <>
      <ServicesHero />
      <ServicesFeatures />
      <ServiceProcess />
      <ProjectQuote />
      <TestimonialSlider />
      <ServicesCTA />
    </>
  );
}
