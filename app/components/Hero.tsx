import { ArrowRight } from "lucide-react";
import Button from "./ui/Button";
import Container from "./ui/Container";
import WhatsAppLink from "./ui/WhatsAppLink";
import styles from "./Hero.module.css";

export default function Hero() {
  return (
    <section aria-labelledby="hero-title" className={`orbit-hero ${styles.hero}`}>
      <Container>
        <p lang="en" className="eyebrow">Design. Engineering. Strategy.</p>
        <h1 id="hero-title" className={styles.title}>
          Transformamos ideias em{" "}
          <span className={styles.highlight}>experiências digitais.</span>
        </h1>
        <p className={styles.description}>
          Criamos sites, sistemas e aplicativos sob medida para empresas e ampliamos a capacidade de entrega de agências e equipes de tecnologia.
        </p>
        <div className="mx-auto mt-6 flex max-w-xs flex-col justify-center gap-3 sm:mt-8 sm:max-w-none sm:flex-row lg:mt-10">
          <WhatsAppLink>Vamos construir juntos</WhatsAppLink>
          <Button href="/projetos" variant="secondary" className="group">
            Explore nossos projetos
            <ArrowRight size={18} aria-hidden="true" className="motion-safe:transition-transform motion-safe:group-hover:translate-x-1" />
          </Button>
        </div>
      </Container>
      <p lang="en" className={styles.signature}>We Can Go. We Code. We Convert.</p>
    </section>
  );
}
