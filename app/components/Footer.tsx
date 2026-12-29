"use client";

import { reveal } from "@/app/lib/motion";
import { partnershipUrl, whatsappUrl } from "@/app/lib/whatsapp";
import Container from "./ui/Container";
import NavigationLink from "./ui/NavigationLink";
import Wordmark from "./ui/Wordmark";
import { navItems } from "@/app/lib/navigation";
import { motion } from "framer-motion";
import { FaGithub, FaInstagram, FaLinkedin, FaWhatsapp } from "react-icons/fa6";

const footerItems = [...navItems, { href: "/privacidade", label: "Privacidade" }];

export default function Footer() {
  return (
    <footer className="relative border-t border-white/10 bg-background/40 text-light">
      <Container className="grid gap-12 py-16 md:grid-cols-3">
        {/* Logo e descrição */}
        <div>
          <Wordmark />
          <p className="text-sm text-text-gray mt-4 font-satoshi font-medium leading-relaxed max-w-sm">
            Estúdio de design e desenvolvimento de produtos digitais. Parceiro de empresas, agências e equipes de tecnologia.
          </p>
        </div>

        {/* Navegação */}
        <div className="flex flex-col gap-2 text-sm font-poppins">
          <span className="text-light font-semibold mb-2 uppercase tracking-wide">
            Navegação
          </span>
          <nav aria-label="Rodapé" className="grid grid-flow-col grid-cols-2 grid-rows-4 gap-x-4 gap-y-2">
            {footerItems.map(({ href, label }) => (
              <NavigationLink
                key={href}
                href={href}
                label={href === partnershipUrl ? "Parcerias" : label}
                placement="footer"
              />
            ))}
          </nav>
        </div>

        {/* Redes sociais */}
        <motion.div
          {...reveal()}
          className="flex flex-col gap-4"
        >
          <span className="text-light font-semibold mb-2 font-poppins uppercase tracking-wide">
            Fale com a gente
          </span>
          <div className="flex flex-wrap items-center gap-4 text-xl">
            <a
              href={whatsappUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-base hover:text-primary transition"
            >
              <FaWhatsapp aria-hidden="true" /> (51) 99938-1964
            </a>
            <a
              href="https://instagram.com/kangostudiio"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-primary transition"
            >
              <span className="sr-only">Instagram</span>
              <FaInstagram />
            </a>
            <a
              href="https://linkedin.com/in/mateus23"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-primary transition"
            >
              <span className="sr-only">LinkedIn</span>
              <FaLinkedin />
            </a>
            <a
              href="https://github.com/Mateusp23"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-primary transition"
            >
              <span className="sr-only">GitHub</span>
              <FaGithub />
            </a>
          </div>
          <span className="text-text-gray text-md font-satoshi font-medium">Torres - RS</span>
        </motion.div>
      </Container>

      {/* Créditos finais */}
      <motion.div
        {...reveal()}
        className="border-t border-white/10 py-6 text-center font-satoshi font-medium text-sm text-text-gray"
      >
        © {new Date().getFullYear()} KANGO Studio. We Can Go. We Code. We Convert.
      </motion.div>
    </footer>
  );
}
