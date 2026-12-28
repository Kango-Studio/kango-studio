import Reveal from "@/app/components/ui/Reveal";
import Link from "next/link";
import { PanelsTopLeft, Workflow, Smartphone, ShoppingBag, ArrowUpRight } from "lucide-react";
import { services } from "@/app/lib/services";
import { whatsappUrl } from "@/app/lib/whatsapp";

const icons = [PanelsTopLeft, Workflow, Smartphone, ShoppingBag];

export default function ServicesSection() {
  return (
    <section className="mx-auto max-w-7xl px-6 py-16 text-center md:py-24">
      <h2 className="font-poppins text-3xl font-semibold md:text-4xl">
        O que você quer <span className="text-primary">desenvolver?</span>
      </h2>
      <div className="mt-10 grid gap-6 text-left sm:grid-cols-2 xl:grid-cols-4">
        {services.map(({ title, project, description }, index) => {
          const Icon = icons[index];
          return (
            <Reveal key={title} index={index}>
              <article className="flex h-full flex-col rounded-xl border border-white/10 bg-surface p-6 transition hover:border-primary">
                <Icon size={30} className="mb-5 text-primary" aria-hidden="true" />
                <h3 className="mb-2 font-poppins text-lg font-semibold">{title}</h3>
                <p className="mb-6 grow font-satoshi leading-relaxed text-[#d6d3e3]">{description}</p>
                <a
                  href={whatsappUrl(project)}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Pedir orçamento para ${project} pelo WhatsApp`}
                  className="inline-flex items-center gap-1 font-satoshi font-bold text-primary hover:underline"
                >
                  Pedir orçamento <ArrowUpRight size={17} aria-hidden="true" />
                </a>
              </article>
            </Reveal>
          );
        })}
      </div>
      <Link href="/servicos" className="mt-10 inline-block font-satoshi font-medium underline underline-offset-4 hover:text-primary">
        Ver serviços e preços
      </Link>
    </section>
  );
}
