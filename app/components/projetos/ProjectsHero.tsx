import { ArrowDown } from "lucide-react";
import Container from "../ui/Container";
import Button from "../ui/Button";

export default function ProjectsHero() {
  return (
    <section className="orbit-hero orbit-hero-inner relative isolate flex min-h-[70svh] items-center overflow-hidden pt-32 pb-16 text-center font-satoshi">
      <Container>
        <p className="eyebrow mb-5">Projetos</p>
        <h1 className="mx-auto max-w-4xl text-[clamp(2.5rem,6vw,5.5rem)] leading-[1.04] font-bold tracking-[-.05em] text-balance">
          Nosso trabalho pela voz de <span className="text-primary">quem nos contratou.</span>
        </h1>
        <p className="mx-auto mt-6 mb-8 max-w-xl text-lg text-balance text-copy">
          Estamos preparando o portfólio completo. Enquanto isso, conheça a experiência de quem desenvolveu projetos com a Kango.
        </p>
        <Button href="#depoimentos" variant="secondary">
          Ler depoimentos <ArrowDown size={18} aria-hidden="true" />
        </Button>
      </Container>
    </section>
  );
}
