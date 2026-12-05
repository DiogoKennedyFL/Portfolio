import '../styles/FaleConosco.css';

function FaleConosco() {
  return (
    <section className="content-section contact-section" id="contato">
      <div className="container py-5">
        <div className="contact-box">
          <div className="row align-items-center g-4">
            <div className="col-lg-7">
              <span className="section-kicker">Vamos conversar?</span>
              <h2 className="display-6 fw-bold mt-2">Fale conosco</h2>
              <p className="mb-0">
                Conte um pouco sobre sua ideia ou projeto. Será um prazer
                conhecer o que você está planejando.
              </p>
            </div>
            <div className="col-lg-5 text-lg-end">
              <a className="btn btn-dark btn-lg" href="#servicos">
                Conheça os serviços
              </a>
            </div>
        </div>
        </div>
      </div>
    </section>
  );
}

export default FaleConosco;
