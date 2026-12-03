const Contato = () => {
  return (
    <section
      id="contato"
      className="bg-primary bg-grain text-primary-foreground py-10 sm:py-15"
    >
      <div className="site-shell flex flex-col items-center text-center">
        <h2 className="font-semibold text-5xl lg:text-7xl text-balance my-5 text-center">
          Agende a primeira aula:
        </h2>
        <hr className="my-4 site-shell w-[90%]" />
        <a
          target="_blank"
          rel="noopener noreferrer"
          href="https://wa.me/5511916854747"
          className="my-4 inline-flex hover:scale-105 transition-transform duration-200 items-center rounded-full bg-background px-8 py-4 sm:px-15 sm:py-6 font-display text-xl sm:text-3xl font-semibold text-primary"
        >
          Fale comigo pelo WhatsApp
        </a>
      </div>
    </section>
  );
};

export default Contato;
