import { Link, NavLink } from "react-router-dom";
import "./Header.css";

function Header() {
  return (
    <header className="header">
      <div className="container">
        <h1 className="logo">JOHN DOE</h1>

        <nav>
          <ul>
            <li><NavLink to="/" end>HOME</NavLink></li>
            <li><NavLink to="/services">SERVICES</NavLink></li>
            <li><NavLink to="/portfolio">PORTFOLIO</NavLink></li>
            <li><NavLink to="/contact">CONTACT</NavLink></li>
            <li><NavLink to="/mentions">MENTIONS LÉGALES</NavLink></li>
          </ul>
        </nav>
      </div>
    </header>
  );
}

export default Header;
