"use client";

import { reveal } from "@/app/lib/motion";
import { motion } from "framer-motion";
import { FaLightbulb, FaCode, FaRocket, FaChartLine } from "react-icons/fa";
import Button from "./ui/Button";

const items = [
  {
    icon: <FaLightbulb />,
    title: "Soluções criativas",
    desc: "Designs únicos, pensados para destacar sua marca no mercado digital.",
  },
  {
    icon: <FaCode />,
    title: "Engenharia de software",
    desc: "React, Next.js, Tailwind e TypeScript. Sem templates ou plataformas limitadas.",
  },
  {
    icon: <FaRocket />,
    title: "Alta performance",
    desc: "Otimizamos imagens, código e carregamento para que as páginas abram rapidamente, inclusive no celular.",
  },
  {
    icon: <FaChartLine />,
    title: "Foco em resultado",
    desc: "Arquitetura pensada para conversão, SEO técnico e estratégias integradas.",
  },
];

export default function ExpertiseKango() {
  return (
    <section className="relative py-24 px-6 text-light overflow-hidden">

      <div className="max-w-7xl mx-auto text-center z-10 relative">
        <motion.h2
          {...reveal()}
          className="text-3xl md:text-4xl font-satoshi font-semibold mb-10"
        >
          Transforme sua presença online com a{" "}
          <span className="text-primary">expertise KANGO</span>
        </motion.h2>

        {/* Cards grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          {items.map((item, index) => (
            <motion.div
              key={index}
              {...reveal(index)}
            >
              <div className="bg-surface border border-white/10 rounded-xl p-6 shadow-lg hover:border-primary motion-safe:hover:-translate-y-1 transition-[translate,border-color] duration-200">
                <div className="text-primary text-2xl mb-3">{item.icon}</div>
                <h3 className="text-lg font-poppins font-semibold mb-2">
                  {item.title}
                </h3>
                <p className="text-sm text-white/75 font-satoshi">
                  {item.desc}
                </p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Botão final */}
        <motion.div
          {...reveal()}
          className="mt-10"
        >
          <Button href="/contato" variant="primary">
            Solicitar orçamento
          </Button>
        </motion.div>
      </div>
    </section>
  );
}
