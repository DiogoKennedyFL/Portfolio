import javascriptImage from '../images/javascript.png';
import mongodbImage from '../images/mongodb.png';
import nodejsImage from '../images/nodejs.png';
import reactImage from '../images/react.png';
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
              <img src={javascriptImage} alt="JavaScript" />
              <img src={mongodbImage} alt="MongoDB" />
              <img src={nodejsImage} alt="Node.js" />
              <img src={reactImage} alt="React" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Sobre;
