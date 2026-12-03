const Materias = () => {
  return (
    <section className="bg-primary bg-grain text-primary-foreground py-12 md:py-20">
      <div className="site-shell w-[90%] flex flex-col items-center  mx-auto md:justify-between text-center">
        <h2 className="font-semibold text-center text-5xl lg:text-7xl text-balance my-3 px-5">
          Matérias que atendo
        </h2>
      </div>
      <hr className="my-4 site-shell w-[90%]" />

      {/* Divisão com os blocos de Matérias */}
      <div className="site-shell grid grid-cols-1 md:grid-cols-2 gap-4 my-10">
        {/* Bloco 1 */}
        <div className="flex flex-col items-start p-6 border-l-4 hover:-translate-y-2 transition-transform duration-100 border-primary bg-background text-foreground rounded-xl">
          <p className="font-display font-semibold text-3xl text-primary my-3">
            Matemática
          </p>
          <p className="text-lg">ensinada com exemplos intuitivos</p>
        </div>

        {/* Bloco 2 */}
        <div className="flex flex-col items-start p-6 border-l-4 hover:-translate-y-2 transition-transform duration-100 border-primary bg-background text-foreground rounded-xl">
          <p className="font-display font-semibold text-3xl text-primary my-3">
            Física
          </p>
          <p className="text-lg">demonstrada com conceitos cotidianos</p>
        </div>

        {/* Bloco 3 */}
        <div className="flex flex-col items-start p-6 border-l-4 hover:-translate-y-2 transition-transform duration-100 border-primary bg-background text-foreground rounded-xl">
          <p className="font-display font-semibold text-3xl text-primary my-3">
            Inglês
          </p>
          <p className="text-lg">
            focado na compreensão e gramática para a prova
          </p>
        </div>

        {/* Bloco 4 */}
        <div className="flex flex-col items-start p-6 border-l-4 hover:-translate-y-2 transition-transform duration-100 border-primary bg-background text-foreground rounded-xl">
          <p className="font-display font-semibold text-3xl text-primary my-3">
            Filosofia
          </p>
          <p className="text-lg">educando para o pensamento crítico</p>
        </div>
      </div>
    </section>
  );
};

export default Materias;
