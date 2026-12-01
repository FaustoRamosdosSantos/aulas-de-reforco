const Contato = () => {
  return (
    <section
      id="contato"
      className="bg-primary bg-grain text-primary-foreground py-8"
    >
      <div className="container mx-auto flex flex-col items-center text-center">
        <h1 className="font-semibold text-7xl my-3 text-center">
          Vamos começar?
        </h1>
        <p className="text-3xl my-4">
          Entre em contato e marque sua primeira aula.
        </p>
        <a
          href="#"
          className="my-4 inline-flex items-center rounded-full bg-background px-8 py-3 font-display text-lg font-semibold text-primary"
        >
          Fale comigo pelo WhatsApp
        </a>
      </div>
    </section>
  );
};

export default Contato;
