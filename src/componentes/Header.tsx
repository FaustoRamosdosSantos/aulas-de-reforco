const Header = () => {
  return (
    <div>
      <header className="justify-between items-center mx-auto w-[90%] flex">
        <div className="flex items-center">
          <img
            src="/icon-512.png"
            alt="Logo"
            className="h-20 w-20 inline-block mt-1"
          />
          <h1 className="text-xl font-bold inline-block mx-3">Phi Ensino</h1>
        </div>
        <div>
          <p>Área do Aluno | Área do Responsável | Área do Professor</p>
        </div>
      </header>
      <hr className="my-2 w-full" />
    </div>
  );
};

export default Header;
