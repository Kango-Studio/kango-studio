import WhatsAppLink from "../ui/WhatsAppLink";
import Button from "../ui/Button";
import { ArrowDown } from "lucide-react";

export default function ServicesHero() {
  return (
    <section className="orbit-hero orbit-hero-inner relative isolate pt-24 pb-16 min-h-svh md:min-h-[80vh] flex items-center justify-center overflow-hidden">

      <div className="container mx-auto px-4 md:px-8 relative z-20">
        <div className="max-w-4xl mx-auto text-center">
          <div>
            <span className="inline-block py-1.5 px-4 bg-[#F56A84]/10 text-[#F56A84] rounded-full text-sm font-medium mb-6">
              NOSSOS SERVIÇOS
            </span>
          </div>

          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
            Desenvolvimento de <span className="text-primary">sites, landing pages, sistemas e apps</span>
          </h1>

          <p className="text-lg md:text-xl text-[#d6d3e3] mb-10">
            Atraia clientes com sites e landing pages, simplifique a operação com sistemas e ofereça seus serviços pelo celular.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <WhatsAppLink>Orçar pelo WhatsApp</WhatsAppLink>

            <Button href="#servicos" variant="secondary">
              Ver serviços <ArrowDown size={18} aria-hidden="true" />
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
