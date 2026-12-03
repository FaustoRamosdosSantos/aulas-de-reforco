const ComoFunciona = () => {
  return (
    <section className="bg-background py-12 md:py-20">
      <div className="site-shell mx-auto text-center">
        <h2 className="font-semibold text-5xl lg:text-7xl text-balance my-3 text-center">
          Como Funciona
        </h2>
      </div>

      {/* Divisão com os blocos de Como Funciona */}
      <div className="grid grid-cols-[minmax(0,20rem)] justify-center site-shell lg:grid-cols-[repeat(3,minmax(0,20rem))] gap-x-4 mt-10">
        {/* Bloco 1 */}
        <div className="flex flex-col items-start p-1 max-w-xs">
          <div className="flex w-full items-center gap-4 my-3">
            <span className="font-display hover:scale-105 transition-transform duration-200 font-extrabold text-5xl text-primary">
              01
            </span>
            <span className="h-px flex-1 bg-primary/30" />
          </div>
          <p className="text-2xl sm:text-3xl">Entre em contato</p>
          <p className="text-lg mt-2 max-w-xs">
            Mande uma mensagem pelo WhatsApp. Conversamos sobre as necessidades
            do estudante e tiramos as primeiras dúvidas.
          </p>
        </div>

        {/* Bloco 2 */}
        <div className="flex flex-col items-start p-1 max-w-xs">
          <div className="flex w-full items-center gap-4 my-3">
            <span className="font-display hover:scale-105 transition-transform duration-200 font-extrabold text-5xl text-primary">
              02
            </span>
            <span className="h-px flex-1 bg-primary/30" />
          </div>
          <p className="text-2xl sm:text-3xl">Primeira Aula</p>
          <p className="text-lg mt-2 max-w-xs">
            Faço um diagnóstico rápido para entender o nível atual e monto um
            plano de aulas sob medida para o seu estudante.
          </p>
        </div>

        {/* Bloco 3 */}
        <div className="flex flex-col items-start p-1 max-w-xs">
          <div className="flex w-full items-center gap-4 my-3">
            <span className="font-display hover:scale-105 transition-transform duration-200 font-extrabold text-5xl text-primary">
              03
            </span>
          </div>
          <p className="text-2xl sm:text-3xl">Acompanhamento contínuo</p>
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
