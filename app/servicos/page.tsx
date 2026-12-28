import { pageMetadata } from "@/app/lib/seo";
import ServicesCTA from "../components/servicos/ServicesCTA";
import ServicesFeatures from "../components/servicos/ServicesFeatures";
import ServicesHero from "../components/servicos/ServicesHero";
import ServicesPricing from "../components/servicos/ServicesPricing";
import ServiceProcess from "../components/servicos/ServicesProcess";
import TestimonialSlider from "../components/TestimonialsSlider";

export const metadata = pageMetadata(
  "/servicos",
  "Desenvolvimento de sites, sistemas e apps",
  "Conheça os serviços da Kango Studio, veja preços de sites e lojas virtuais e solicite uma proposta para seu sistema ou aplicativo.",
);

export default function Servicos() {
  return (
    <>
      <ServicesHero />
      <ServicesFeatures />
      <ServiceProcess />
      <ServicesPricing />
      <TestimonialSlider />
      <ServicesCTA />
    </>
  );
}
