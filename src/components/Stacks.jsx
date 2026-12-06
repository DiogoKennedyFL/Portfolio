import javascriptImage from '../images/javascript.png';
import mongodbImage from '../images/mongodb.png';
import nodejsImage from '../images/nodejs.png';
import reactImage from '../images/react.png';
import sassImage from '../images/sass.png';
import '../styles/Stacks.css';

function Sobre() {
  return (
    <section className="about-section" id="sobre">
      <div className="about-container">
        <div className="about-content">
          <div className="about-heading">
            <h2>Principais Stacks</h2>
          </div>
          <div className="about-description">
            <div className="stack-logos">
              <div className="stack-logo-item" tabIndex={0}>
                <img src={javascriptImage} alt="JavaScript" />
                <span className="stack-logo-label">JavaScript</span>
              </div>
              <div className="stack-logo-item" tabIndex={0}>
                <img src={mongodbImage} alt="MongoDB" />
                <span className="stack-logo-label">MongoDB</span>
              </div>
              <div className="stack-logo-item" tabIndex={0}>
                <img src={nodejsImage} alt="Node.js" />
                <span className="stack-logo-label">NodeJS</span>
              </div>
              <div className="stack-logo-item" tabIndex={0}>
                <img src={sassImage} alt="Sass" />
                <span className="stack-logo-label">Sass</span>
              </div>
              <div className="stack-logo-item" tabIndex={0}>
                <img src={reactImage} alt="React" />
                <span className="stack-logo-label">ReactJS</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Sobre;
