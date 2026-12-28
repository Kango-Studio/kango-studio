import WhatsAppLink from "../ui/WhatsAppLink";

export default function ContactHero() {
  return (
    <section className="orbit-hero orbit-hero-inner relative isolate pt-24 pb-16 min-h-svh md:min-h-[75vh] flex items-center justify-center overflow-hidden">

      <div className="container mx-auto px-4 md:px-8 relative z-20">
        <div className="max-w-4xl mx-auto text-center">
          <div>
            <span className="inline-block font-poppins py-1.5 px-4 bg-[#F56A84]/10 text-[#F56A84] rounded-full text-sm font-medium mb-6">
              FALE CONOSCO
            </span>
          </div>

          <h1 className="text-3xl font-poppins md:text-4xl lg:text-5xl font-bold mb-6">
            Vamos conversar sobre seu <span className="text-[#F56A84]">projeto</span>?
          </h1>

          <p className="text-lg md:text-xl font-satoshi text-[#d6d3e3] mb-10">
            Seja por WhatsApp ou e-mail, estamos prontos para ouvir suas
            ideias e ajudar sua marca a crescer.
          </p>

          <div>
            <WhatsAppLink>Falar no WhatsApp</WhatsAppLink>
          </div>
        </div>
      </div>
    </section>
  );
}