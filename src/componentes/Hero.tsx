const Hero = () => {
  return (
    <section className="bg-primary bg-grain text-primary-foreground py-10">
      <div className="site-shell flex flex-col items-center text-center">
        <p className="font-semibold text-sm uppercase tracking-[0.18em] text-primary-foreground/60 my-5">
          Acompanhamento Escolar
        </p>
        <img
          src="/icon-512.png"
          alt="Logo"
          className="h-36 w-36 sm:h-50 sm:w-50 my-5 mt-3 hover:scale-120 transition-transform duration-1000"
        />
        <h1 className="font-extrabold text-4xl sm:text-6xl lg:text-7xl my-6 md:px-10 max-w-6xl">
          Aulas Particulares de Matemática e Física que realmente fazem a
          diferença
        </h1>
        <p className="text-lg sm:text-2xl my-3 md:px-10 max-w-5xl">
          Reforço escolar personalizado, com relatórios claros para os pais e
          metodologia que respeita o ritmo de cada aluno. Sem enrolação.
        </p>
        <a
          href="#contato"
          className="my-3 inline-flex hover:scale-105 transition-transform duration-200 items-center rounded-full bg-background px-8 py-3 font-display text-lg font-semibold text-primary"
        >
          Falar Comigo
        </a>
      </div>
    </section>
  );
};

export default Hero;
