import { useMemo } from 'react';
import Particles from '@tsparticles/react';
import '../styles/Inicio.css';

function Inicio() {
  const particlesOptions = useMemo(
    () => ({
      fullScreen: { enable: false },
      fpsLimit: 45,
      interactivity: {
        detectsOn: 'window',
        events: {
          onClick: { enable: true, mode: 'push' },
          onHover: { enable: true, mode: 'grab' },
          resize: true,
        },
        modes: {
          grab: {
            distance: 140,
            links: { opacity: 0.4 },
          },
          push: { quantity: 3 },
        },
      },
      motion: {
        reduce: { factor: 4, value: true },
      },
      particles: {
        color: { value: '#d6c6ff' },
        links: {
          color: '#b8a4ff',
          distance: 145,
          enable: true,
          opacity: 0.2,
          width: 1,
        },
        move: {
          direction: 'none',
          enable: true,
          outModes: { default: 'out' },
          random: true,
          speed: 0.7,
          straight: false,
        },
        number: { value: 42 },
        opacity: { value: { min: 0.15, max: 0.45 } },
        shape: { type: 'circle' },
        size: { value: { min: 1, max: 3 } },
      },
      detectRetina: true,
    }),
    [],
  );

  return (
    <section className="content-section home-section" id="inicio">
      <Particles
        id="inicio-particles"
        className="home-particles"
        options={particlesOptions}
      />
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
