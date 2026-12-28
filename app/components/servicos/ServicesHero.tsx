import { whatsappUrl } from "@/app/lib/whatsapp";

export default function ServicesHero() {
  return (
    <section className="orbit-hero orbit-hero-inner relative isolate pt-24 pb-16 min-h-svh md:min-h-[80vh] flex items-center justify-center overflow-hidden">

      <div className="container mx-auto px-4 md:px-8 relative z-20">
        <div className="max-w-4xl mx-auto text-center">
          <div>
            <span className="inline-block py-1.5 px-4 bg-[#F56A84]/10 text-[#F56A84] rounded-full text-sm font-medium mb-6">
              NOSSOS SERVIÇOS
            </span>
          </div>

          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
            Desenvolvimento de <span className="text-primary">sites, sistemas e apps</span>
          </h1>

          <p className="text-lg md:text-xl text-[#d6d3e3] mb-10">
            Do primeiro protótipo ao lançamento, desenvolvemos o software que sua empresa precisa para vender, atender e organizar a operação.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href={whatsappUrl()}
              className="py-4 px-8 bg-[#F56A84] hover:bg-[#F56A84]/90 text-white rounded-lg font-medium transition-colors duration-300 flex items-center justify-center"
            >
              Orçar pelo WhatsApp
              <svg className="w-5 h-5 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 5l7 7m0 0l-7 7m7-7H3"></path>
              </svg>
            </a>

            <a
              href="#servicos"
              className="py-4 px-8 bg-transparent border border-[#F56A84] text-[#F56A84] hover:bg-[#F56A84]/10 rounded-lg font-medium transition-colors duration-300 flex items-center justify-center"
            >
              Ver serviços
              <svg className="w-5 h-5 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7"></path>
              </svg>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
