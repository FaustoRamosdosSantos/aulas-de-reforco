const Materias = () => {
  return (
    <section className="bg-primary bg-grain text-primary-foreground py-10">
      <div className="site-shell w-[90%] flex flex-col items-center md:flex-row mx-5 md:mx-20 md:justify-between text-center">
        <h1 className="font-semibold text-7xl my-3 px-5">
          Matérias que atendo
        </h1>
        <p className="font-semibold text-2xl my-3 px-5">
          Do ensino fundamental ao médio.
        </p>
      </div>
      <hr className="my-10 site-shell w-[90%]" />

      {/* Divisão com os blocos de Matérias */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-4 mx-5 md:mx-20 my-10">
        <div className="flex flex-col items-start p-6 border-l-4 border-primary bg-background text-foreground rounded-xl">
          <p className="font-display font-semibold text-3xl text-primary my-3">Matemática</p>
          <p className="text-lg">ensinada com exemplos intuitivos</p>
        </div>

        <div className="flex flex-col items-start p-6 border-l-4 border-primary bg-background text-foreground rounded-xl">
          <p className="font-display font-semibold text-3xl text-primary my-3">Física</p>
          <p className="text-lg">demonstrada com conceitos cotidianos</p>
        </div>

        <div className="flex flex-col items-start p-6 border-l-4 border-primary bg-background text-foreground rounded-xl">
          <p className="font-display font-semibold text-3xl text-primary my-3">Inglês</p>
          <p className="text-lg">
            focado na compreensão e gramática para a prova
          </p>
        </div>

        <div className="flex flex-col items-start p-6 border-l-4 border-primary bg-background text-foreground rounded-xl">
          <p className="font-display font-semibold text-3xl text-primary my-3">Filosofia</p>
          <p className="text-lg">educando para o pensamento crítico</p>
        </div>
      </div>
      <hr className="my-5 site-shell" />
    </section>
  );
};

export default Materias;
