const Contato = () => {
  return (
    <section
      id="contato"
      className="bg-primary bg-grain text-primary-foreground py-15"
    >
      <div className="container mx-auto flex flex-col items-center text-center">
        <h2 className="font-semibold text-7xl my-10 text-center">
          Agende a primeira aula:
        </h2>
        <a
          target="_blank"
          rel="noopener noreferrer"
          href="https://wa.me/5511916854747"
          className="my-4 inline-flex hover:scale-105 transition-transform duration-200 items-center rounded-full bg-background px-15 py-6 font-display text-3xl font-semibold text-primary"
        >
          Fale comigo pelo WhatsApp
        </a>
      </div>
    </section>
  );
};

export default Contato;
