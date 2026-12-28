"use client";

import { reveal } from "@/app/lib/motion";
import { whatsappUrl } from "@/app/lib/whatsapp";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { navItems, isActiveRoute } from "@/app/lib/navigation";
import { motion } from "framer-motion";
import { FaGithub, FaInstagram, FaLinkedin, FaWhatsapp } from "react-icons/fa6";

const footerItems = [...navItems, { href: "/privacidade", label: "Privacidade" }];

export default function Footer() {
  const pathname = usePathname();

  return (
    <footer className="relative border-t border-white/10 bg-background/40 text-light">
      <motion.div
        {...reveal()}
        className="max-w-7xl mx-auto px-6 py-16 grid grid-cols-1 md:grid-cols-3 gap-12"
      >
        {/* Logo e descrição */}
        <div>
          <Link href="/" className="text-2xl tracking-widest">
            <span className="text-light font-satoshi">KAN</span>
            <span className="font-bold font-poppins text-primary">GO</span>
          </Link>
          <p className="text-sm text-text-gray mt-4 font-satoshi font-medium leading-relaxed max-w-sm">
            Desenvolvimento de sites, lojas virtuais, sistemas e aplicativos sob medida.
          </p>
        </div>

        {/* Navegação */}
        <div className="flex flex-col gap-2 text-sm font-poppins">
          <span className="text-light font-semibold mb-2 uppercase tracking-wide">
            Navegação
          </span>
          {footerItems.map(({ href, label }) => (
            <Link
              key={href}
              href={href}
              aria-current={isActiveRoute(pathname, href) ? "page" : undefined}
              className="w-fit font-satoshi font-medium transition-colors hover:text-primary aria-[current=page]:text-primary aria-[current=page]:underline underline-offset-4"
            >
              {label}
            </Link>
          ))}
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
              <FaInstagram />
            </a>
            <a
              href="https://linkedin.com/in/mateus23"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-primary transition"
            >
              <FaLinkedin />
            </a>
            <a
              href="https://github.com/Mateusp23"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-primary transition"
            >
              <FaGithub />
            </a>
          </div>
          <span className="text-text-gray text-md font-satoshi font-medium">Torres - RS</span>
        </motion.div>
      </motion.div>

      {/* Créditos finais */}
      <motion.div
        {...reveal()}
        className="border-t border-white/10 py-6 text-center font-satoshi font-medium text-sm text-text-gray"
      >
        © {new Date().getFullYear()} KANGO Studio. Feito com ♥ em React, por devs de verdade.
      </motion.div>
    </footer>
  );
}
