# Phi Ensino — Aulas de Reforço

Página inicial do **Phi Ensino**, meu ambiente de aulas particulares de matemática e física. Esta é uma **versão de demonstração**, feita para o meu portfólio, reconstruída do zero com **React, TypeScript e Tailwind CSS**, mantendo a identidade do projeto original (cores, fontes e conteúdo).

🔗 **Site no ar:** aulas-de-reforco-gamma.vercel.app

## O que a página tem

- **Cabeçalho** com a marca e os acessos de Aluno, Responsável e Professor.
- **Apresentação** com a proposta das aulas e um botão que rola suavemente até o contato.
- **Vantagens** do acompanhamento personalizado.
- **Matérias** atendidas.
- **Como funciona**, em três etapas: contato, primeira aula e acompanhamento contínuo.
- **Contato** com botão para o WhatsApp.
- **Rodapé** com links para WhatsApp, Instagram e LinkedIn.
- Uma janela "Sobre este projeto", que explica o contexto ao entrar.

A página é responsiva e foi conferida de 320px a 1366px de largura, sem rolagem horizontal.

> Os links de contato levam aos meus canais reais. Os botões de acesso do cabeçalho são ilustrativos nesta versão: no site completo, eles levam às áreas do aluno, do responsável e do professor.

## Tecnologias

- **[React](https://react.dev/)** com **[TypeScript](https://www.typescriptlang.org/)**.
- **[Tailwind CSS v4](https://tailwindcss.com/)**, com o tema (cores, fontes e sombras) definido em `src/index.css`.
- **[Vite](https://vite.dev/)** para o build.
- Fontes Outfit e Inter, instaladas com o [Fontsource](https://fontsource.org/).
- Ícones em SVG da biblioteca [Tabler Icons](https://tabler.io/icons) (licença MIT).
- Elemento nativo `<dialog>` para a janela de aviso, sem biblioteca de componentes.

## Estrutura

```
src/
├── main.tsx              inicia o React e carrega as fontes
├── App.tsx               monta a página, seção por seção
├── index.css             Tailwind, tema e utilitários
└── componentes/
    ├── Header.tsx          marca e botões de acesso
    ├── Hero.tsx            apresentação
    ├── Vantagens.tsx       vantagens do acompanhamento
    ├── Materias.tsx        matérias atendidas
    ├── ComoFunciona.tsx    as três etapas
    ├── Contato.tsx         chamada para o WhatsApp
    ├── Footer.tsx          links e redes sociais
    └── ModalSobre.tsx      explicação sobre o projeto
public/                     ícone da marca
```

## Decisões de projeto

- **Mobile first:** as classes sem prefixo valem para todas as telas, e `sm:`, `md:` e `lg:` ajustam o layout em telas maiores.
- **Tema em um só lugar:** as cores e fontes da marca são tokens no `@theme` do Tailwind (`bg-primary`, `text-foreground`, `font-display`), em vez de valores soltos pelos componentes.
- **Largura padronizada:** o utilitário `site-shell` define a largura máxima e a margem lateral de todas as seções.
- **HTML semântico:** um único `h1`, `h2` nas seções, `h3` nos cartões, links (`<a>`) para navegação e `aria-hidden` nos ícones decorativos.
- **Rolagem suave** até o contato, desligada automaticamente para quem prefere menos movimento (`motion-safe:`).
- O aviso "Sobre este projeto" usa `sessionStorage` para não reabrir na mesma aba depois de fechado.

## Licença

Distribuído sob a licença do arquivo [LICENSE](LICENSE).
