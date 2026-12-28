"use client";

import { navItems, isActiveRoute } from "@/app/lib/navigation";
import { whatsappUrl } from "@/app/lib/whatsapp";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import { FaInstagram, FaWhatsapp } from "react-icons/fa6";

function MenuLinks({ onSelect }: { onSelect?: () => void }) {
  const pathname = usePathname();

  return navItems.map(({ href, label }) => {
    const active = isActiveRoute(pathname, href);
    return (
      <li key={href}>
        <Link
          href={href}
          aria-current={active ? "page" : undefined}
          onClick={onSelect}
          className={`relative block w-fit py-1 md:py-2 transition-colors hover:text-primary ${active ? "text-primary" : ""}`}
        >
          {label}
          {active && (
            <motion.span
              aria-hidden="true"
              layoutId={onSelect ? "mobile-active-route" : "desktop-active-route"}
              className="absolute inset-x-0 bottom-0 h-0.5 rounded-full bg-primary"
              transition={{ duration: 0.22, ease: "easeOut" }}
            />
          )}
        </Link>
      </li>
    );
  });
}

export default function Nav() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 w-full z-50 backdrop-blur text-light">
      <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
        {/* Logo */}
        <Link href="/" className="text-2xl tracking-widest">
          <span className="text-light font-satoshi">KAN</span>
          <span className="font-bold font-poppins text-primary">GO</span>
        </Link>

        {/* Menu Desktop */}
        <ul className="hidden md:flex gap-8 text-sm font-poppins uppercase -tracking-tighter">
          <MenuLinks />
        </ul>

        {/* Botão Desktop */}
        <Link
          href={whatsappUrl()}
          className="hidden md:block bg-primary text-white px-4 py-2 rounded-xl text-sm font-poppins font-medium hover:brightness-110 transition"
        >
          Falar no WhatsApp
        </Link>

        {/* Botão Hambúrguer */}
        <button
          className="md:hidden text-light text-2xl"
          onClick={() => setIsOpen(!isOpen)}
          aria-expanded={isOpen}
          aria-label="Abrir menu"
        >
          ☰
        </button>
      </div>

      {/* Menu Mobile */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ duration: 0.24, ease: [0.32, 0.72, 0, 1] }}
            className="fixed top-0 right-0 h-dvh w-3/4 bg-background text-light z-50 p-6 md:hidden shadow-lg"
          >
            <div className="flex justify-between items-center mb-8">
              <span className="text-xl font-bold">Menu</span>
              <button
                className="text-3xl"
                onClick={() => setIsOpen(false)}
                aria-label="Fechar menu"
              >
                ×
              </button>
            </div>

            {/* Menu links */}
            <ul className="flex flex-col gap-4 text-lg font-poppins mb-16">
              <MenuLinks onSelect={() => setIsOpen(false)} />
              <li>
                <Link
                  href={whatsappUrl()}
                  onClick={() => setIsOpen(false)}
                  className="block bg-primary text-white text-center px-4 py-2 rounded-xl font-medium"
                >
                  Falar no WhatsApp
                </Link>
              </li>
            </ul>

            {/* Rodapé com ícones sociais */}
            <div className="absolute bottom-6 left-6 flex gap-6">
              <Link
                href={whatsappUrl()}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WhatsApp"
              >
                <FaWhatsapp className="w-6 h-6 text-light hover:text-primary transition" />
              </Link>
              <Link
                href="https://instagram.com/kangostudiio"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
              >
                <FaInstagram className="w-6 h-6 text-light hover:text-primary transition" />
              </Link>
            </div>

          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
