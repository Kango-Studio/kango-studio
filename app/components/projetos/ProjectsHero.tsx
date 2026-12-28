import WhatsAppLink from "../ui/WhatsAppLink";

export default function ProjectsHero() {
  return (
    <section className="orbit-hero orbit-hero-inner relative isolate pt-24 pb-16 w-full min-h-svh md:min-h-[80vh] flex items-center justify-center overflow-hidden">

      <div className="container mx-auto px-4 md:px-8 relative z-20 text-center">
        <div className="mb-6">
          <span className="inline-block font-poppins py-1.5 px-4 bg-[#F56A84]/10 text-[#F56A84] rounded-full text-sm font-medium mb-6">
            NOSSOS PROJETOS
          </span>
        </div>

        <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 leading-tight tracking-tight">
          <span className="block font-satoshi">Transformamos ideias em</span>
          <span className="text-[#F56A84] font-satoshi">experiências digitais</span>
        </h1>

        <p className="text-lg md:text-xl font-satoshi text-[#d6d3e3] max-w-2xl mx-auto mb-10">
          Estamos preparando nosso portfólio. Conte o que você precisa e peça exemplos de projetos pelo WhatsApp.
        </p>

        <div>
          <WhatsAppLink>Falar sobre meu projeto</WhatsAppLink>
        </div>
      </div>
    </section>
  );
}