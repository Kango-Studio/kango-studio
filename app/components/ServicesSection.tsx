import Container from "./ui/Container";
import SectionHeading from "./ui/SectionHeading";
import Reveal from "@/app/components/ui/Reveal";
import Button from "./ui/Button";
import { FaWhatsapp } from "react-icons/fa6";
import { PanelsTopLeft, MousePointerClick, Workflow, Smartphone, ArrowRight } from "lucide-react";
import { services } from "@/app/lib/services";
import { whatsappUrl } from "@/app/lib/whatsapp";

const icons = [PanelsTopLeft, MousePointerClick, Workflow, Smartphone];

export default function ServicesSection() {
  return (
    <section className="py-16 text-center md:py-24">
      <Container>
        <SectionHeading eyebrow="Serviços">
          O que você quer <span className="text-primary">desenvolver?</span>
        </SectionHeading>
        <div className="mt-10 grid gap-6 text-left sm:grid-cols-2 xl:grid-cols-4">
          {services.map(({ title, project, description }, index) => {
            const Icon = icons[index];
            return (
              <Reveal key={title} index={index}>
                <article className="flex h-full flex-col rounded-xl border border-white/10 bg-surface p-6 transition hover:border-primary">
                  <Icon size={30} className="mb-5 text-primary" aria-hidden="true" />
                  <h3 className="mb-2 font-poppins text-lg font-semibold">{title}</h3>
                  <p className="mb-6 grow font-satoshi leading-relaxed text-[#d6d3e3]">{description}</p>
                  <Button
                    href={whatsappUrl(project)}
                    variant="subtle"
                    size="sm"
                    aria-label={`Pedir orçamento para ${project} pelo WhatsApp`}
                    className="self-start"
                  >
                    <FaWhatsapp size={18} aria-hidden="true" /> Pedir orçamento
                  </Button>
                </article>
              </Reveal>
            );
          })}
        </div>
        <Button href="/servicos" variant="secondary" className="mt-10">
          Conhecer os serviços <ArrowRight size={18} aria-hidden="true" />
        </Button>
      </Container>
    </section>
  );
}
