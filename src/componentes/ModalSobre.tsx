import { useEffect, useRef } from "react";

const CHAVE = "avisoPhiEnsinoFechado";

const ModalSobre = () => {
  const dialogRef = useRef<HTMLDialogElement>(null);

  // Abre ao entrar, se a pessoa ainda não fechou o aviso nesta aba
  useEffect(() => {
    if (!sessionStorage.getItem(CHAVE)) {
      dialogRef.current?.showModal();
    }
  }, []);

  return (
    <dialog
      ref={dialogRef}
      onClose={() => sessionStorage.setItem(CHAVE, "sim")}
      aria-labelledby="sobre-titulo"
      className="m-auto max-h-[90vh] w-[calc(100%-2rem)] max-w-md overflow-y-auto rounded-2xl bg-secondary p-6 text-left text-foreground backdrop:bg-black/60"
    >
      <h2
        id="sobre-titulo"
        className="text-center font-display text-2xl font-bold"
      >
        SOBRE ESTE PROJETO
      </h2>
      <hr className="my-4 border-t border-primary/30" />

      <p className="mt-4 text-justify">
        Este é um site de demonstração, parte do meu portfólio. Ele reproduz a
        página inicial do <span className="font-bold">Phi Ensino</span>, meu
        ambiente de aulas particulares de{" "}
        <span className="font-bold">matemática</span> e{" "}
        <span className="font-bold">física</span>.
      </p>
      <p className="mt-3 text-justify">
        Nesta versão, reconstruí a página do zero com{" "}
        <span className="font-bold">React</span>,{" "}
        <span className="font-bold">TypeScript</span> e
        <span className="font-bold">Tailwind</span>, mantendo a identidade do
        projeto original (cores, fontes e conteúdo) e cuidando da responsividade
        para celular.
      </p>
      <p className="mt-3 text-justify">
        Os botões de contato levam para o meu WhatsApp e minhas redes sociais
        reais.
      </p>
      <p className="mt-3 text-justify">
        Os botões de "Aluno", "Responsável" e "Professor" não funcionam, pois
        não há backend neste projeto. Eles apenas simulam a navegação para as
        páginas internas do Phi Ensino.
      </p>

      <hr className="my-4 border-t border-primary/30" />

      <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
        <a
          href="https://github.com/FaustoRamosdosSantos/aulas-de-reforco"
          target="_blank"
          rel="noopener noreferrer"
          className="rounded-xl px-2 py-2 hover:bg-primary/30 transform-content duration-300 focus-visible:bg-secondary focus-visible:outline-hidden"
        >
          Ver o código
        </a>

        <a
          href="https://www.phiensino.com.br/"
          target="_blank"
          rel="noopener noreferrer"
          className="rounded-xl px-2 py-2 hover:bg-primary/30 transform-content duration-300 focus-visible:bg-secondary focus-visible:outline-hidden"
        >
          Phi Ensino
        </a>

        <form method="dialog">
          <button className="cursor-pointer rounded-xl bg-primary px-5 py-2 font-semibold text-primary-foreground hover:brightness-90 focus-visible:brightness-90 focus-visible:outline-hidden">
            Fechar
          </button>
        </form>
      </div>
    </dialog>
  );
};

export default ModalSobre;
