import Header from '../components/Header.jsx';
import Inicio from '../components/Inicio.jsx';
import Sobre from '../components/Sobre.jsx';
import Servicos from '../components/Servicos.jsx';
import FaleConosco from '../components/FaleConosco.jsx';
import './App.css';

function App() {
  return (
    <>
      <Header />
      <main>
        <Inicio />
        <Sobre />
        <Servicos />
        <FaleConosco />
      </main>
    </>
  );
}

export default App;
