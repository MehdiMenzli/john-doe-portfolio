import { Link } from "react-router-dom";
import "../styles/footer.css";

export default function Footer() {
  return (
    <footer className="footer">

      <div className="footer-container">

        {/* COLONNE 1 */}
        <div className="footer-col">
          <h4>John Doe</h4>
          <p>40 rue Laure Diebold<br />69009 Lyon, France</p>
          <p>10 20 30 40 50</p>
          <p>john.doe@gmail.com</p>

          <div className="footer-socials">
            <i className="bi bi-github"></i>
            <i className="bi bi-twitter"></i>
            <i className="bi bi-linkedin"></i>
          </div>
        </div>

        {/* COLONNE 2 */}
        <div className="footer-col">
          <h4>Liens utiles</h4>
          <ul>
            <li><Link to="/">Accueil</Link></li>
            <li><Link to="/services">Services</Link></li>
            <li><Link to="/portfolio">Portfolio</Link></li>
            <li><Link to="/contact">Me contacter</Link></li>
            <li><Link to="/mentions-legales">Mentions légales</Link></li>
          </ul>
        </div>

        {/* COLONNE 3 */}
        <div className="footer-col">
          <h4>Mes dernières réalisations</h4>
          <ul>
            <li>Fresh Food</li>
            <li>Restaurant Akira</li>
            <li>Espace bien-être</li>
            <li>SEO</li>
            <li>Création d'une API</li>
            <li>Maquette d’un site</li>
          </ul>
        </div>

      </div>

      <div className="footer-bottom">
        © 2025 John Doe – Tous droits réservés
      </div>

    </footer>
  );
}
