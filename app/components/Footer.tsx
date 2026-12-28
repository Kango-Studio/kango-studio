"use client";

import { whatsappUrl } from "@/app/lib/whatsapp";
import Link from "next/link";
import { motion } from "framer-motion";
import { FaGithub, FaInstagram, FaLinkedin, FaWhatsapp } from "react-icons/fa6";

export default function Footer() {
  return (
    <footer className="relative border-t border-white/10 bg-background/40 text-light">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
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
          {["/", "/sobre", "/servicos", "/projetos", "/contato", "/privacidade"].map((link, i) => (
            <motion.div
              key={link}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.05 }}
              viewport={{ once: true }}
            >
              <Link href={link} className="hover:text-primary transition capitalize font-satoshi font-medium">
                {link === "/" ? "Home" : link.replace("/", "")}
              </Link>
            </motion.div>
          ))}
        </div>

        {/* Redes sociais */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          viewport={{ once: true }}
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
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ delay: 0.3, duration: 0.8 }}
        viewport={{ once: true }}
        className="border-t border-white/10 py-6 text-center font-satoshi font-medium text-sm text-text-gray"
      >
        © {new Date().getFullYear()} KANGO Studio. Feito com ♥ em React, por devs de verdade.
      </motion.div>
    </footer>
  );
}
