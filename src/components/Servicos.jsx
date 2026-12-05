import '../styles/Servicos.css';
import servicos from './servicos.js';

function Servicos() {
  return (
    <section className="content-section services-section" id="servicos">
      <div className="container py-5">
        <div className="text-center mb-4 mb-lg-5">
          <span className="section-kicker">Como podemos ajudar</span>
          <h2 className="display-6 fw-bold mt-2 mb-0">Nossos serviços</h2>
        </div>

        <div className="row g-3 g-lg-4">
          {servicos.map((servico) => (
            <div className="col-12 col-md-6 col-lg-4" key={servico.numero}>
              <article className="service-box h-100 rounded-4 p-4">
                <span className="service-number">{servico.numero}</span>
                <h3 className="h4 fw-bold mt-4">{servico.titulo}</h3>
                <p className="mb-0">{servico.descricao}</p>
              </article>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Servicos;
