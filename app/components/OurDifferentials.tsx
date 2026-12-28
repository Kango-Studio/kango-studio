"use client";

import { reveal } from "@/app/lib/motion";
import { whatsappUrl } from "@/app/lib/whatsapp";
import { useState } from "react";
import { motion } from "framer-motion";
import {
  FaCode,
  FaRocket,
  FaUserTie,
  FaShieldAlt,
  FaSearch,
  FaPenFancy,
} from "react-icons/fa";
import layoutHero from "@/app/images/layout-hero.webp";
import kangarooIcon from "@/public/kango-small.webp";
import Button from "./ui/Button";

const items = [
  {
    title: "Código Profissional",
    icon: <FaCode className="text-primary text-xl" />,
    description:
      "Nada de plataformas engessadas ou templates prontos. Desenvolvemos sites, sistemas e apps para a rotina de cada negócio.",
  },
  {
    title: "Design Premium",
    icon: <FaPenFancy className="text-primary text-xl" />,
    description:
      "Interfaces modernas, pensadas por designers especializados em UI/UX. Navegação fluida com visual impactante.",
  },
  {
    title: "Performance & SEO",
    icon: <FaRocket className="text-primary text-xl" />,
    description:
      "Seu site leve, rápido e pronto para ranquear no Google desde o lançamento. SEO técnico de verdade, direto no código.",
  },
  {
    title: "Equipe Especialista",
    icon: <FaUserTie className="text-primary text-xl" />,
    description:
      "Você fala direto com quem executa: devs, designers e copywriters que vivem tecnologia e desenvolvimento de software todos os dias.",
  },
  {
    title: "Segurança & Arquitetura",
    icon: <FaShieldAlt className="text-primary text-xl" />,
    description:
      "Deploy seguro, código limpo e boas práticas. Proteção para o seu site e para os dados dos seus clientes.",
  },
  {
    title: "Copywriting Estratégico",
    icon: <FaSearch className="text-primary text-xl" />,
    description:
      "Textos claros, persuasivos e objetivos. Direcionamos o visitante para a ação certa, com naturalidade.",
  },
];

export default function OurDifferentials() {
  const [selected, setSelected] = useState(0);

  return (
    <section className="w-full py-20 relative overflow-hidden">

      <div className="relative max-w-7xl w-full mx-auto px-4 grid md:grid-cols-2 gap-12 items-center z-10">
        {/* Left: Texto */}
        <div>
          <div className="flex items-center justify-between md:justify-start gap-4 mb-6 flex-wrap">
            <motion.h2
              {...reveal()}
              className="text-3xl md:text-4xl font-poppins text-light font-semibold leading-snug"
            >
              Por que <span className="text-primary">escolher</span> a{" "}
              <span className="font-satoshi leading-tight">KAN</span>
              <span className="text-primary font-poppins leading-tight">GO</span>?
            </motion.h2>

            <img
              src={kangarooIcon.src} loading="lazy"
              alt="Ícone do canguru Kango"
              className="w-10 h-10 object-contain"
            />
          </div>

          <motion.p
            {...reveal()}
            className="text-light/70 mb-10 text-base leading-relaxed font-satoshi"
          >
            Utilizamos as mesmas tecnologias adotadas por empresas como <strong>Netflix,
              Facebook, Carrefour e McDonald's</strong> — com uma equipe experiente e especializada
            em performance digital.
          </motion.p>

          <ul className="space-y-4">
            {items.map((item, index) => (
              <motion.li
                key={index}
                onClick={() => setSelected(index)}
                {...reveal(index)}
                className={`flex items-start gap-4 p-4 rounded-xl cursor-pointer transition-[color,background-color,border-color,box-shadow,scale] ${selected === index
                    ? "bg-muted/10 border-l-4 border-primary"
                    : "hover:bg-muted/5"
                  }`}
              >
                <div>{item.icon}</div>
                <div>
                  <h3 className="text-sm md:text-base font-semibold text-light mb-1 font-poppins">
                    {item.title}
                  </h3>
                  <p className="text-sm text-light/60 font-satoshi">
                    {item.description}
                  </p>
                </div>
              </motion.li>
            ))}
          </ul>
        </div>

        {/* Right: Imagem com glow e botão */}
        <motion.div
          {...reveal()}
          className="relative flex flex-col items-center gap-6 max-w-md mx-auto"
        >
          {/* Glow ao redor da imagem */}
          <div className="absolute -top-10 -left-10 w-[320px] h-[320px] bg-primary rounded-full blur-[100px] opacity-30 z-0" />

          <img
            src={layoutHero.src} loading="lazy" width={layoutHero.width} height={layoutHero.height}
            alt="Ilustração representativa do nosso diferencial"
            className="relative z-10 rounded-xl shadow-xl w-full max-w-md border border-border motion-safe:transition-transform motion-safe:hover:scale-105"
          />

          <Button
            href={whatsappUrl()}
            variant="outline"
            className="w-fit z-10 mt-4"
          >
            Falar com a equipe pelo WhatsApp
          </Button>
        </motion.div>
      </div>
    </section>
  );
}
