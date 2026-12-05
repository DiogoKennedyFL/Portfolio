import Header from './components/Header.jsx';
import Inicio from './components/Inicio.jsx';
import Stacks from './components/Stacks.jsx';
import Projetos from './components/Projetos.jsx';
import Contato from './components/Contato.jsx';

function App() {
  return (
    <>
      <Header />
      <main>
        <Inicio />
        <Stacks />
        <Projetos />
        <Contato />
      </main>
    </>
  );
}

export default App;
