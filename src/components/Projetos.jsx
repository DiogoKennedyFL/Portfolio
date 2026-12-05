import { useMemo } from 'react';
import Particles from '@tsparticles/react';
import '../styles/Projetos.css';
import servicos from './servicos.js';

function Projetos() {
  const particlesOptions = useMemo(
    () => ({
      fullScreen: { enable: false },
      fpsLimit: 45,
      motion: {
        reduce: { factor: 4, value: true },
      },
      particles: {
        color: { value: '#d6c6ff' },
        links: {
          color: '#b8a4ff',
          distance: 140,
          enable: true,
          opacity: 0.12,
          width: 1,
        },
        move: {
          direction: 'none',
          enable: true,
          outModes: { default: 'out' },
          random: true,
          speed: 0.4,
          straight: false,
        },
        number: { value: 32 },
        opacity: { value: { min: 0.1, max: 0.35 } },
        shape: { type: 'circle' },
        size: { value: { min: 1, max: 2.5 } },
      },
      detectRetina: true,
    }),
    [],
  );

  return (
    <section className="content-section services-section" id="servicos">
      <Particles
        id="servicos-particles"
        className="services-particles"
        options={particlesOptions}
      />
      <div className="container py-5">
        <div className="text-center mb-4 mb-lg-5">
          <h2 className="display-6 fw-bold mt-2 mb-0">Projetos</h2>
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

export default Projetos;
