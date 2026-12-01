const Header = () => {
  return (
    <header className="bg-primary text-primary-foreground">
      <div className="justify-between items-center mx-auto w-[90%] flex py-3 border-b border-primary-foreground/15">
        <div className="flex items-center">
          <span className="grid h-20 w-20 place-items-center overflow-hidden rounded-full bg-background">
            <img
              src="/icon-512.png"
              alt="Logo"
              className="h-full w-full object-cover"
            />
          </span>
          <h1 className="text-xl font-bold inline-block mx-3">Phi Ensino</h1>
        </div>
        <div>
          <p>Área do Aluno | Área do Responsável | Área do Professor</p>
        </div>
      </div>
    </header>
  );
};

export default Header;
