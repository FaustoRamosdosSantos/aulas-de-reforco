const Hero = () => {
  return (
    <section className="py-10">
      <div className="container mx-auto flex flex-col items-center text-center">
        <p className="font-semibold text-2xl my-5 px-10">
          Acompanhamento Escolar
        </p>
        <img src="/icon-512.png" alt="Logo" className="h-50 w-50 my-5 mt-3" />
        <h1 className="font-semibold text-6xl my-6 px-10 max-w-6xl">
          Aulas Particulares de Matemática e Física que realmente fazem a
          diferença
        </h1>
        <p className="font-semibold  text-3xl my-1 px-10 max-w-5xl">
          Reforço escolar personalizado, com relatórios claros para os pais e
          metodologia que respeita o ritmo de cada aluno. Sem enrolação.
        </p>
        <h2 className="font-semibold  text-2xl my-3 px-10">Falar Comigo</h2>
      </div>
      <hr className="mt-15 w-full" />
    </section>
  );
};

export default Hero;
