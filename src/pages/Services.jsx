import uxIcon from "../assets/icons/ux.png";
import devIcon from "../assets/icons/dev.png";
import seoIcon from "../assets/icons/seo.png";
import "../styles/services.css"; 

export default function Services() {
  return (
    <div className="services-page">

      {/* Banner de la page Services */}
      <div className="services-hero"></div>

      <h1 className="services-title">Mon offre de services</h1>
      <p className="services-subtitle">
        Voici les prestations sur lesquelles je peux intervenir
      </p>

      <div className="services-line"></div>

      <div className="services-cards">

        {/* CARD 1 */}
        <div className="service-card">
          <img src={uxIcon} alt="UX Design" className="service-icon" />
          <h3>UX Design</h3>
          <p>
            L’UX Design est une discipline qui consiste à concevoir des produits
            (sites web, applications mobiles, logiciels…) en plaçant
            l’utilisateur au centre des préoccupations.
          </p>
        </div>

        {/* CARD 2 */}
        <div className="service-card">
          <img src={devIcon} alt="Développement web" className="service-icon" />
          <h3>Développement web</h3>
          <p>
            Le développement de sites web consiste à créer des sites internet
            en utilisant des langages de programmation (HTML, CSS, JavaScript,
            PHP…) et des frameworks (Bootstrap, React, Angular…).
          </p>
        </div>

        {/* CARD 3 */}
        <div className="service-card">
          <img src={seoIcon} alt="Référencement" className="service-icon" />
          <h3>Référencement</h3>
          <p>
            Le référencement naturel (SEO) consiste à optimiser un site web
            pour améliorer sa visibilité dans les résultats des moteurs de
            recherche (Google, Bing, Yahoo…).
          </p>
        </div>

      </div>
    </div>
  );
}
