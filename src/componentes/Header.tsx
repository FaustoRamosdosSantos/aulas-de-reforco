const Header = () => {
  return (
    <header className="bg-primary text-primary-foreground">
      <div className="justify-between items-center mx-auto w-[90%] flex py-3 border-b border-primary-foreground/15">
        <div className="flex items-center">
          <img
            src="/icon-512.png"
            alt="Logo"
            className="h-15 w-15 hover:scale-115 transition-transform duration-200"
          />
          <p className="text-2xl  font-bold inline-block mx-3">Phi Ensino</p>
        </div>
        <div>
          <a
            href="#"
            className="my-4 mx-2 inline-flex hover:scale-105 transition-transform duration-200 items-center rounded-full bg-background px-5 py-2 font-display text-lg font-semibold text-primary"
          >
            Área do Aluno
          </a>
          <a
            href="#"
            className="my-4 mx-2 inline-flex hover:scale-105 transition-transform duration-200 items-center rounded-full bg-background px-5 py-2 font-display text-lg font-semibold text-primary"
          >
            Área do Responsável
          </a>
          <a
            href="#"
            className="my-4 mx-2 inline-flex hover:scale-105 transition-transform duration-200 items-center rounded-full bg-background px-5 py-2 font-display text-lg font-semibold text-primary"
          >
            Área do Professor
          </a>
        </div>
      </div>
    </header>
  );
};

export default Header;
