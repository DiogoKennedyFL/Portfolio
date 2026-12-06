import { useEffect, useState } from 'react';
import '../styles/Header.css';

function Header() {
  const [activeHref, setActiveHref] = useState(
    () => window.location.hash || '#inicio',
  );

  useEffect(() => {
    const syncActiveLink = () => {
      setActiveHref(window.location.hash || '#inicio');
    };

    window.addEventListener('hashchange', syncActiveLink);
    return () => window.removeEventListener('hashchange', syncActiveLink);
  }, []);

  return (
    <header>
      <nav className="navbar navbar-expand-lg navbar-dark site-navbar fixed-top">
        <div className="container">
          <a
            className="site-brand"
            href="#inicio"
            onClick={() => setActiveHref('#inicio')}
          >
            Diôgo Kennedy
          </a>

          <button
            className="navbar-toggler"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#headerMenu"
            aria-controls="headerMenu"
            aria-expanded="false"
            aria-label="Abrir menu de navegação"
          >
            <span className="navbar-toggler-icon" />
          </button>

          <div className="collapse navbar-collapse" id="headerMenu">
            <ul className="navbar-nav ms-auto align-items-lg-center gap-lg-2">
              <li className="nav-item">
                <a
                  className={`nav-link${activeHref === '#inicio' ? ' active' : ''}`}
                  aria-current={activeHref === '#inicio' ? 'page' : undefined}
                  href="#inicio"
                  onClick={() => setActiveHref('#inicio')}
                >
                  Início
                </a>
              </li>
              <li className="nav-item">
                <a
                  className={`nav-link${activeHref === '#sobre' ? ' active' : ''}`}
                  aria-current={activeHref === '#sobre' ? 'page' : undefined}
                  href="#sobre"
                  onClick={() => setActiveHref('#sobre')}
                >
                  Stacks
                </a>
              </li>
              <li className="nav-item">
                <a
                  className={`nav-link${activeHref === '#projetos' ? ' active' : ''}`}
                  aria-current={activeHref === '#projetos' ? 'page' : undefined}
                  href="#projetos"
                  onClick={() => setActiveHref('#projetos')}
                >
                  Projetos
                </a>
              </li>
              <li className="nav-item mt-2 mt-lg-0 ms-lg-2">
                <a className="btn btn-primary" href="#contato">
                  Contato
                </a>
              </li>
            </ul>
          </div>
        </div>
      </nav>
    </header>
  );
}

export default Header;