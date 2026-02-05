import "../styles/portfolio.css";

import img1 from "../assets/images/fresh-food.jpg";
import img2 from "../assets/images/restaurant-japonais.jpg";
import img3 from "../assets/images/espace-bien-etre.jpg";
import img4 from "../assets/images/seo.jpg";
import img5 from "../assets/images/creation-api.jpg";
import img6 from "../assets/images/maquette-site-web.jpg";

export default function Portfolio() {
  return (
    <div className="portfolio-page">

      {/* BANNIÈRE */}
      <div className="portfolio-hero">
        <div className="portfolio-overlay">
          <h1>Portfolio</h1>
          <p>Mes réalisations</p>
        </div>
      </div>

      {/* CONTENU */}
      <div className="portfolio-container">
        <h2>Portfolio</h2>
        <p>Voici quelques-unes de mes réalisations</p>
        <div className="portfolio-line"></div>

        <div className="portfolio-grid">

          <div className="portfolio-card">
            <img src={img1} alt="Fresh Food" />
            <h3>Fresh Food</h3>
            <p>Site de vente de produits frais en ligne</p>
            <button>Voir</button>
            <p>Site réalisé avec PHP et MySQL</p>
          </div>

          <div className="portfolio-card">
            <img src={img2} alt="Restaurant Akira" />
            <h3>Restaurant Akira</h3>
            <p>Site de vente de produits frais en ligne</p>
            <button>Voir</button>
            <p>Site réalisé avec WordPress </p>
          </div>

          <div className="portfolio-card">
            <img src={img3} alt="Espace bien-être" />
            <h3>Espace bien-être</h3>
            <p>Site de vente de produits frais en ligne</p>
            <button>Voir</button>
            <p>Site réalisée avec LARAVEL</p>
          </div>

          <div className="portfolio-card">
            <img src={img4} alt="SEO" />
            <h3>SEO</h3>
            <p>Amélioration du référencement d'un site e-commerce</p>
            <button>Voir</button>
            <p>Utilisation des outils SEO</p>
          </div>

          <div className="portfolio-card">
            <img src={img5} alt="Création API" />
            <h3>Création Création API</h3>
            <p>Création d'une API RESTFULL public</p>
            <button>Voir</button>
            <p>PHP-SYMFONY</p>
          </div>

          <div className="portfolio-card">
            <img src={img6} alt="Création d'un site web" />
            <h3>Création d'un site web</h3>
            <p>Création d'un prototype d'un site</p>
            <button>Voir</button>
            <p>Réalisé avec Figma</p>
          </div>

        </div>
      </div>

    </div>
  );
}
