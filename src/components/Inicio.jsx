import '../styles/Inicio.css';

function Inicio() {
  return (
    <section className="content-section home-section" id="inicio">
      <div className="container py-5 py-lg-6">
          <h1 className="display-4 fw-bold mb-3">Ideias que viram realidade</h1>
          <p className="lead mb-4">
            Um espaço feito para apresentar soluções, compartilhar ideias e
            ajudar você a chegar mais longe.
          </p>
          <a className="btn btn-primary btn-lg" href="#servicos">
            Conheça nossos serviços
          </a>
      </div>
    </section>
  );
}

export default Inicio;
