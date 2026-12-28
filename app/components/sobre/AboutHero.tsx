
export default function AboutHero() {
  return (
    <section className="orbit-hero orbit-hero-inner relative isolate pt-24 pb-16 w-full min-h-svh md:min-h-[80vh] flex items-center justify-center overflow-hidden">

      <div className="w-full px-6 md:px-8 relative z-20">
        <div className="max-w-4xl mx-auto text-center">
          <div>
            <span className="inline-block font-poppins py-1.5 px-4 bg-[#F56A84]/10 text-[#F56A84] rounded-full text-sm font-medium mb-8">
              SOBRE NÓS
            </span>
          </div>

          <h1 className="text-4xl md:text-5xl lg:text-6xl font-satoshi font-bold mb-8">
            Quem está por trás da KAN<span className="text-[#F56A84] font-poppins">GO</span>?
          </h1>

          <p className="text-base md:text-lg lg:text-xl font-satoshi text-[#d6d3e3] mb-12 px-4 md:px-0">
            Somos uma dupla movida por propósito, performance e design. Criamos
            experiências digitais que unem tecnologia, criatividade e resultado.
          </p>

          <div>
            <a
              href="#essencia"
              className="inline-flex font-satoshi items-center py-4 px-8 bg-[#F56A84] hover:bg-[#F56A84]/90 text-white rounded-lg font-medium transition-colors duration-300"
            >
              Conheça nossa jornada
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