const Header = () => {
  return (
    <header className="bg-primary text-primary-foreground">
      <div className="mx-auto flex w-[90%] flex-col gap-3 border-b border-primary-foreground/15 py-3 md:flex-row md:items-center md:justify-between">
        <div className="m-2 mt-4 flex items-center justify-start gap-2">
          <img
            src="/icon-512.png"
            alt="Logo"
            className="h-15 w-15 hover:scale-115 transition-transform duration-200"
          />
          <p className="text-2xl  font-bold inline-block mx-3">Phi Ensino</p>
        </div>
        <div className="flex flex-wrap justify-end mx-2 gap-2">
          <a
            href="#"
            className="inline-flex hover:scale-105 transition-transform duration-200 items-center rounded-full bg-background px-4 py-1 font-display text-xs font-semibold text-primary sm:px-5 sm:text-lg"
          >
            Aluno
          </a>
          <a
            href="#"
            className="inline-flex hover:scale-105 transition-transform duration-200 items-center rounded-full bg-background px-4 py-1 font-display text-xs font-semibold text-primary sm:px-5 sm:text-lg"
          >
            Responsável
          </a>
          <a
            href="#"
            className="inline-flex hover:scale-105 transition-transform duration-200 items-center rounded-full bg-background px-4 py-1 font-display text-xs font-semibold text-primary sm:px-5 sm:text-lg"
          >
            Professor
          </a>
        </div>
      </div>
    </header>
  );
};

export default Header;
