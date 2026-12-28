import Reveal from "@/app/components/ui/Reveal";
import { services } from "@/app/lib/services";
import WhatsAppLink from "../ui/WhatsAppLink";

export default function ServicesFeatures() {
  return (
    <section id="servicos" className="mx-auto max-w-6xl px-6 py-20">
      <h2 className="mb-10 text-center text-3xl font-bold md:text-4xl">
        Serviços de <span className="text-primary">desenvolvimento</span>
      </h2>
      <div className="grid gap-6 md:grid-cols-2">
        {services.map(({ title, project, description, features }, index) => (
          <Reveal key={title} index={index}>
            <article className="flex h-full flex-col items-start rounded-xl border border-white/10 bg-surface p-6 md:p-8">
              <h3 className="mb-3 text-xl font-bold">{title}</h3>
              <p className="text-[#d6d3e3]">{description}</p>
              <ul className="my-6 grid grow list-inside list-disc gap-2 text-sm marker:text-primary lg:grid-cols-2">
                {features.map(feature => <li key={feature}>{feature}</li>)}
              </ul>
              <WhatsAppLink project={project}>Orçar pelo WhatsApp</WhatsAppLink>
            </article>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
