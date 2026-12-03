import Header from "./componentes/Header.tsx";
import Hero from "./componentes/Hero.tsx";
import Vantagens from "./componentes/Vantagens.tsx";
import Materias from "./componentes/Materias.tsx";
import ComoFunciona from "./componentes/ComoFunciona.tsx";
import Contato from "./componentes/Contato.tsx";
import Footer from "./componentes/Footer.tsx";
import ModalSobre from "./componentes/ModalSobre.tsx";

const App = () => {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Vantagens />
        <Materias />
        <ComoFunciona />
        <Contato />
      </main>
      <Footer />
      <ModalSobre />
    </>
  );
};

export default App;
