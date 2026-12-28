import WhatsAppLink from "./ui/WhatsAppLink";
import styles from "./Hero.module.css";

export default function Hero() {
  return (
    <section className="orbit-hero relative isolate flex min-h-svh flex-col items-center justify-center overflow-hidden px-5 pt-24 pb-16 text-center font-satoshi">
      <div className={styles.content}>
        <p className="mb-5 text-[11px] font-medium tracking-[.16em] text-[#ffc1d2] uppercase sm:text-sm">
          Desenvolvimento de software
        </p>
        <h1 className="text-[clamp(2.4rem,5.9vw,6rem)] leading-[1.05] font-bold tracking-[-.05em] text-balance">
          Sites, sistemas e aplicativos{" "}
          <span className={`block ${styles.highlight}`}>sob medida</span>
        </h1>
        <p className="mx-auto mt-5 max-w-[38rem] text-lg leading-relaxed text-balance text-[#d6d3e3] sm:text-xl">
          A Kango cria sites para atrair clientes, sistemas para automatizar processos e apps para vender e atender pelo celular.
        </p>
        <div className="mt-8">
          <WhatsAppLink />
        </div>
      </div>
    </section>
  );
}
