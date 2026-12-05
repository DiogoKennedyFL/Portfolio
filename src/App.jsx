import Header from './components/Header.jsx';
import Inicio from './components/Inicio.jsx';
import Sobre from './components/Sobre.jsx';
import Projetos from './components/Projetos.jsx';
import Contato from './components/Contato.jsx';

function App() {
  return (
    <>
      <Header />
      <main>
        <Inicio />
        <Sobre />
        <Projetos />
        <Contato />
      </main>
    </>
  );
}

export default App;
