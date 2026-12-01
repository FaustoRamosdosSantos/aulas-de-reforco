const ComoFunciona = () => {
  return (
    <section className="bg-background py-8">
      <div className="site-shell px-4 md:px-45 flex justify-between items-center text-center">
        <h1 className="font-semibold text-7xl my-3 text-center">
          Como Funciona
        </h1>
        <p className="text-2xl">um caminho simples, próximo e transparente</p>
      </div>

      {/* Divisão com os blocos de Como Funciona */}
      <div className="grid grid-cols-1 justify-center mx-auto w-fit md:grid-cols-2 lg:grid-cols-3 gap-x-4 mt-10">
        {/* Bloco 1 */}
        <div className="flex flex-col items-start p-1">
          <div className="flex w-full items-center gap-4 my-3">
            <span className="font-display font-extrabold text-5xl text-primary">
              01
            </span>
            <span className="h-px flex-1 bg-primary/30" />
          </div>
          <p className="text-3xl">Entre em contato</p>
          <p className="text-lg mt-2 max-w-xs">
            Mande uma mensagem pelo WhatsApp. Conversamos sobre as necessidades
            do estudante e tiramos as primeiras dúvidas.
          </p>
        </div>

        {/* Bloco 2 */}
        <div className="flex flex-col items-start p-1">
          <div className="flex w-full items-center gap-4 my-3">
            <span className="font-display font-extrabold text-5xl text-primary">
              02
            </span>
            <span className="h-px flex-1 bg-primary/30" />
          </div>
          <p className="text-3xl">Primeira Aula</p>
          <p className="text-lg mt-2 max-w-xs">
            Faço um diagnóstico rápido para entender o nível atual e monto um
            plano de aulas sob medida para o seu estudante.
          </p>
        </div>

        {/* Bloco 3 */}
        <div className="flex flex-col items-start p-1">
          <div className="flex w-full items-center gap-4 my-3">
            <span className="font-display font-extrabold text-5xl text-primary">
              03
            </span>
          </div>
          <p className="text-3xl">Acompanhamento contínuo</p>
          <p className="text-lg mt-2 max-w-xs">
            Você recebe relatório após cada aula e acompanha a evolução de
            perto.
          </p>
        </div>
      </div>
    </section>
  );
};

export default ComoFunciona;
