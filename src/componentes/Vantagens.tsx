const Vantagens = () => {
  return (
    <section className="bg-background py-8 md:py-20">
      <div className="site-shell flex flex-col items-center text-center">
        <h2 className="font-semibold text-4xl sm:text-5xl lg:text-7xl text-balance my-5">
          O que você encontra comigo
        </h2>
      </div>

      <hr className=" site-shell border-primary w-[85%] sm:w-[90%]" />

      {/* Divisão com os blocos de Vantagens */}

      <div className="site-shell grid grid-cols-1 lg:grid-cols-3 gap-0.5 mt-10 overflow-hidden rounded-xl border-2 border-primary bg-primary">
        {/* Vantagem 1 */}
        <div className="relative flex flex-col items-center bg-background p-8 xl:p-15 hover:-translate-y-1 transition-transform duration-100">
          <p className="absolute top-6 right-6 font-display text-lg text-primary/80">
            01
          </p>
          <div className="grid h-14 w-14 place-items-center rounded-full bg-primary/15 text-primary">
            <svg
              className="h-7 w-7"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.7"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H11a3 3 0 0 1 3 3v14a3 3 0 0 0-3-3H4V5.5Zm16 0A2.5 2.5 0 0 0 17.5 3H14v17a3 3 0 0 1 3-3h3V5.5Z" />
            </svg>
          </div>
          <p className="font-semibold text-xl my-3">Reforço personalizado</p>
          <p>
            Aulas adaptadas ao nível e ao ritmo do aluno — do ensino fundamental
            ao médio. Foco no que realmente precisa ser trabalhado, sem
            enrolação.
          </p>
        </div>

        {/* Vantagem 2 */}
        <div className="relative flex flex-col items-center bg-background p-8 xl:p-15 hover:-translate-y-1 transition-transform duration-100">
          <p className="absolute top-6 right-6 font-display text-lg text-primary/80">
            02
          </p>
          <div className="grid h-14 w-14 place-items-center rounded-full bg-primary/15 text-primary">
            <svg
              className="h-7 w-7"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.7"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M20 11.5a8 8 0 0 1-9 7.9 9 9 0 0 1-3.5-1.3L3 20l1.5-4a8 8 0 1 1 15.5-4.5Z" />
            </svg>
          </div>
          <p className="font-semibold text-xl my-3">Relatórios para os pais</p>
          <p>
            Após cada aula você recebe um relato claro: o que foi estudado,
            evolução do aluno e pontos de atenção. Assim você acompanha de
            perto.
          </p>
        </div>

        {/* Vantagem 3 */}
        <div className="relative flex flex-col items-center bg-background p-8 xl:p-15 hover:-translate-y-1 transition-transform duration-100">
          <p className="absolute top-6 right-6 font-display text-lg text-primary/80">
            03
          </p>
          <div className="grid h-14 w-14 place-items-center rounded-full bg-primary/15 text-primary">
            <svg
              className="h-7 w-7"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.7"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <circle cx="12" cy="12" r="9" />
              <path d="M12 7v5l3.5 2" />
            </svg>
          </div>
          <p className="font-semibold text-xl my-3">Horários flexíveis</p>
          <p>
            Presencial ou online. Combinamos os horários diretamente, de forma
            simples e prática.
          </p>
        </div>
      </div>
    </section>
  );
};

export default Vantagens;
