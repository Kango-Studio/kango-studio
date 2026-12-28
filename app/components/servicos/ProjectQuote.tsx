"use client";

import { useState } from "react";
import { Check, Plus } from "lucide-react";
import { services } from "@/app/lib/services";
import Reveal from "../ui/Reveal";
import WhatsAppLink from "../ui/WhatsAppLink";

const list = new Intl.ListFormat("pt-BR", { type: "conjunction" });

export default function ProjectQuote() {
  const [selected, setSelected] = useState<string[]>([]);

  return (
    <section id="orcamento" className="mx-auto max-w-5xl px-6 py-16 text-center">
      <Reveal>
        <h2 className="mb-4 text-3xl font-bold md:text-4xl">
          Monte seu <span className="text-primary">orçamento</span>
        </h2>
        <p className="mx-auto max-w-xl text-balance font-satoshi text-lg text-[#d6d3e3]">
          Conte o que você quer melhorar no seu negócio. Nossa equipe prepara uma proposta com as funcionalidades, o prazo e o investimento para o seu projeto.
        </p>
        <fieldset className="my-8">
          <legend className="mx-auto mb-4 font-medium">Escolha um ou mais serviços</legend>
          <div className="flex flex-wrap justify-center gap-3">
            {services.map(({ title, project }) => {
              const active = selected.includes(project);
              const Icon = active ? Check : Plus;
              return (
                <button
                  key={title}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setSelected(items => items.includes(project)
                    ? items.filter(item => item !== project)
                    : [...items, project])}
                  className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-white/20 bg-surface px-4 py-3 text-sm transition-colors hover:border-primary focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary aria-pressed:border-primary aria-pressed:bg-primary/15 aria-pressed:text-primary"
                >
                  <Icon size={16} aria-hidden="true" />
                  {title}
                </button>
              );
            })}
          </div>
        </fieldset>
        <WhatsAppLink project={selected.length ? list.format(selected) : undefined} />
        <p className="mt-4 text-sm text-[#d6d3e3]">
          Em dúvida? Fale com a gente mesmo sem escolher um serviço.
        </p>
      </Reveal>
    </section>
  );
}
