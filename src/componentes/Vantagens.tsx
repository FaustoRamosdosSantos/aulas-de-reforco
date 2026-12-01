const Vantagens = () => {
  return (
    <section className="py-5">
      <div className="container mx-auto flex flex-col items-center text-center">
        <h1 className="font-semibold text-7xl my-2">
          O que você encontra comigo
        </h1>
        <p className="font-semibold text-2xl my-3 px-10">
          Ensino atento ao aluno e informação clara para a família.
        </p>
      </div>

      {/* Divisão com os blocos de Vantagens */}

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-2 mt-10 mx-5 md:mx-20 w-fit ">
        {/* Vantagem 1 */}

        <div className="flex flex-col items-center p-6 border rounded-lg">
          <div className="container mx-auto flex justify-between items-center text-center">
            <p>"Logo 1"</p>
            <p>01</p>
          </div>
          <p className="font-semibold text-xl my-3">Reforço personalizado</p>
          <p>
            Aulas adaptadas ao nível e ao ritmo do aluno — do ensino fundamental
            ao médio. Foco no que realmente precisa ser trabalhado, sem
            enrolação.
          </p>
        </div>

        {/* Vantagem 2 */}

        <div className="flex flex-col items-center p-6 border rounded-lg">
          <div className="container mx-auto flex justify-between items-center text-center">
            <p>"Logo 2"</p>
            <p>02</p>
          </div>
          <p className="font-semibold text-xl my-3">Relatórios para os pais</p>
          <p>
            Após cada aula você recebe um relato claro: o que foi estudado,
            evolução do aluno e pontos de atenção. Assim você acompanha de
            perto.
          </p>
        </div>

        {/* Vantagem 3 */}

        <div className="flex flex-col items-center p-6 border rounded-lg">
          <div className="container mx-auto flex justify-between items-center text-center">
            <p>"Logo 3"</p>
            <p>03</p>
          </div>
          <p className="font-semibold text-xl my-3">Horários flexíveis</p>
          <p>
            Presencial ou online. Combinamos os horários diretamente, de forma
            simples e prática.
          </p>
        </div>
      </div>
      <hr className="my-10 w-full" />
    </section>
  );
};

export default Vantagens;
