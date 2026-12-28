"use client";

import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import styles from "./Hero.module.css";

function OrbitArt() {
  return (
    <svg aria-hidden="true" className={styles.art} viewBox="-720 -480 1440 960">
      <defs>
        <linearGradient id="orbit" x2="100%" y2="40%">
          <stop stopColor="#ff789f" />
          <stop offset=".28" stopColor="#ec91bf" stopOpacity=".14" />
          <stop offset=".68" stopColor="#9681ff" stopOpacity=".2" />
          <stop offset="1" stopColor="#ad96ff" />
        </linearGradient>
        <radialGradient id="flare" color="#ff6398">
          <stop stopColor="white" />
          <stop offset=".1" stopColor="currentColor" stopOpacity=".9" />
          <stop offset=".35" stopColor="currentColor" stopOpacity=".25" />
          <stop offset="1" stopColor="currentColor" stopOpacity="0" />
        </radialGradient>
        <radialGradient id="violetFlare" href="#flare" color="#a28aff" />
        <g id="star">
          <circle r="40" />
          <path fill="white" d="M-17 0Q0 -1 -0.5 -19Q1 -1 17 0Q1 1 0 19Q-1 1 -17 0" />
          <circle r="2.5" fill="white" />
        </g>
      </defs>
      <g transform="rotate(-16)" fill="none" stroke="url(#orbit)">
        {[1, 1.21, 1.46, 1.76, 2.1].map((scale, index) => (
          <ellipse key={scale} rx={510 * scale} ry={264 * scale} opacity={0.65 - index * 0.12} />
        ))}
      </g>
      <g fill="url(#flare)">
        <use href="#star" x="-490" y="141" />
        <use href="#star" transform="translate(-88 -253) scale(.52)" />
        <use href="#star" transform="translate(-365 365) scale(.36)" />
      </g>
      <g fill="url(#violetFlare)">
        <use href="#star" transform="translate(490 -141) scale(.78)" />
        <use href="#star" transform="translate(88 253) scale(.44)" />
        <use href="#star" transform="translate(589 -285) scale(.35)" />
      </g>
    </svg>
  );
}

export default function Hero() {
  return (
    <section className={`${styles.hero} relative isolate flex min-h-svh flex-col items-center justify-center overflow-hidden px-5 pt-24 pb-16 text-center font-satoshi`}>
      <OrbitArt />
      <motion.div
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        <p className="mb-5 text-[11px] font-medium tracking-[.16em] text-[#ffc1d2] uppercase sm:text-sm">
          We Can Go. We Code. We Convert.
        </p>
        <h1 className="text-[clamp(2.75rem,6.3vw,6.5rem)] leading-[1.04] font-bold tracking-[-.055em] text-balance">
          Sites e <span className={styles.highlight}>Landing Pages</span>
        </h1>
        <p className="mx-auto mt-6 max-w-[34rem] text-lg leading-relaxed text-balance text-[#d6d3e3] sm:text-xl">
          Desenvolvemos experiências digitais por meio de sites que transformam cliques em clientes.
        </p>
        <a
          href="https://wa.me/5551999381964"
          target="_blank"
          rel="noopener noreferrer"
          className="mt-8 inline-flex items-center gap-3 rounded-xl bg-primary px-6 py-4 text-base font-bold text-background shadow-[0_8px_36px_#f56a8430] transition hover:brightness-110"
        >
          Solicite um Orçamento <ArrowUpRight size={20} aria-hidden="true" />
        </a>
      </motion.div>
    </section>
  );
}
