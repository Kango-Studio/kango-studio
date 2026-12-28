import Container from "../ui/Container";

export default function ProjectsHero() {
  return (
    <section className="orbit-hero orbit-hero-inner relative isolate overflow-hidden pt-36 pb-14 text-center font-satoshi md:pt-44">
      <Container>
        <p className="eyebrow mb-5">Portfólio</p>
        <h1 className="text-[clamp(2.5rem,6vw,5.5rem)] leading-[1.04] font-bold tracking-[-.05em] text-balance">
          Projetos <span className="text-primary">selecionados</span>
        </h1>
      </Container>
    </section>
  );
}
