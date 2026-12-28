"use client";

import { Menu, X } from "lucide-react";
import { motion } from "framer-motion";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { FaInstagram, FaWhatsapp } from "react-icons/fa6";
import { navItems } from "@/app/lib/navigation";
import { whatsappUrl } from "@/app/lib/whatsapp";
import Container from "./ui/Container";
import WhatsAppLink from "./ui/WhatsAppLink";
import Wordmark from "./ui/Wordmark";
import NavigationLink from "./ui/NavigationLink";

function MenuLinks({ onSelect }: { onSelect?: () => void }) {
  return navItems.map(item => (
    <li key={item.href}>
      <NavigationLink {...item} placement={onSelect ? "mobile" : "desktop"} onClick={onSelect} />
    </li>
  ));
}

export default function Nav() {
  const dialog = useRef<HTMLDialogElement>(null);
  const [isOpen, setIsOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const panel = dialog.current;
    const desktop = window.matchMedia("(min-width: 64rem)");
    const close = () => panel?.close();
    close();
    desktop.addEventListener("change", close);
    return () => desktop.removeEventListener("change", close);
  }, [pathname]);

  return (
    <header className="fixed inset-x-0 top-0 z-50 bg-background/80 backdrop-blur-xl">
      <Container className="flex h-18 items-center justify-between lg:h-20">
        <Wordmark />
        <nav aria-label="Principal" className="hidden lg:block">
          <ul className="flex items-center gap-6 font-poppins text-sm xl:gap-9">
            <MenuLinks />
          </ul>
        </nav>
        <div className="flex items-center gap-3">
          <WhatsAppLink compact className="hidden sm:inline-flex">Vamos conversar</WhatsAppLink>
          <button
            type="button"
            className="grid size-11 place-items-center rounded-xl bg-white/5 lg:hidden"
            onClick={() => { dialog.current?.showModal(); setIsOpen(true); }}
            aria-expanded={isOpen}
            aria-controls="mobile-menu"
            aria-label="Abrir menu"
          >
            <Menu aria-hidden="true" />
          </button>
        </div>
      </Container>
      <dialog
        id="mobile-menu"
        ref={dialog}
        aria-label="Menu de navegação"
        className="ml-auto h-dvh max-h-none w-[min(88vw,24rem)] max-w-none bg-background text-text-light backdrop:bg-black/55"
        onClose={() => setIsOpen(false)}
        onClick={event => { if (event.target === event.currentTarget) dialog.current?.close(); }}
      >
        {isOpen && (
          <motion.div
            initial={{ x: 18, opacity: 0.8 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ duration: 0.2, ease: "easeOut" }}
            className="flex min-h-full flex-col px-6 pb-8"
          >
            <div className="flex h-18 items-center justify-between">
              <span className="eyebrow">Menu</span>
              <button type="button" className="grid size-11 place-items-center" onClick={() => dialog.current?.close()} aria-label="Fechar menu">
                <X aria-hidden="true" />
              </button>
            </div>
            <nav aria-label="Principal">
              <ul className="my-6 flex flex-col gap-3 font-satoshi text-2xl font-medium">
                <MenuLinks onSelect={() => dialog.current?.close()} />
              </ul>
            </nav>
            <WhatsAppLink className="w-full" onClick={() => dialog.current?.close()}>Vamos conversar</WhatsAppLink>
            <div className="mt-auto flex gap-6 pt-8">
              <a href={whatsappUrl()} target="_blank" rel="noopener noreferrer" aria-label="WhatsApp"><FaWhatsapp size={23} /></a>
              <a href="https://instagram.com/kangostudiio" target="_blank" rel="noopener noreferrer" aria-label="Instagram"><FaInstagram size={23} /></a>
            </div>
          </motion.div>
        )}
      </dialog>
    </header>
  );
}
