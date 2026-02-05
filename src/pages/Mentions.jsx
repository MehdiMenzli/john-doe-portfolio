import { useState } from "react";
import "../styles/mentions.css";

export default function Mentions() {
  const [open, setOpen] = useState(null);

  const toggle = (index) => {
    setOpen(open === index ? null : index);
  };

  return (
    <main className="mentions">

      <h1>Mentions légales</h1>
      <div className="mentions-separator"></div>

      {/* ÉDITEUR */}
      <div className="accordion">
        <button className="accordion-header" onClick={() => toggle(1)}>
          Éditeur du site
          <span className={open === 1 ? "arrow open" : "arrow"}>›</span>
        </button>

        {open === 1 && (
          <div className="accordion-content">
            <p>
              <strong>John Doe</strong><br />
              40 Rue Laure Diebold<br />
              69009 Lyon – France<br />
              Téléphone : 10 10 10 10 10<br />
              Email : john.doe@gmail.com
            </p>
          </div>
        )}
      </div>

      {/* HÉBERGEMENT */}
      <div className="accordion">
        <button className="accordion-header" onClick={() => toggle(2)}>
          Hébergement
          <span className={open === 2 ? "arrow open" : "arrow"}>›</span>
        </button>

        {open === 2 && (
          <div className="accordion-content">
            <p>
              <strong>ALWAYSDATA</strong><br />
              91 rue du faubourg<br />
              Saint honoré – France<br />
              Téléphone : 1007<br />
              Site : www.alwaysdata.com
            </p>
          </div>
        )}
      </div>

      {/* CRÉDITS */}
      <div className="accordion">
        <button className="accordion-header" onClick={() => toggle(3)}>
          Crédits
          <span className={open === 3 ? "arrow open" : "arrow"}>›</span>
        </button>

        {open === 3 && (
          <div className="accordion-content">
            <p> ce site a été réalisé par John Doe étudiant au centre européen de formation. <br />
              Les images utilisées sur ce site sont libre de droits et ont été obtenue surle site Pixabay <br />
              Le FiveIcon de ce site a été fournie par John Doe Icons erstellt von freepick-Flaticon <br />
             
            </p>
          </div>
        )}
      </div>

    </main>
  );
}
