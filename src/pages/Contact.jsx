import "../styles/contact.css";

export default function Contact() {
  return (
    <div className="contact-page">

      {/* BANNIÈRE */}
      <div className="contact-hero">
        <div className="contact-overlay">
          <h1>Contact</h1>
          <p>Pour me contacter en vue d’un entretien ou d'une futre colaboration, merci de remplir le formulaire.</p>
        </div>
      </div>

      {/* CONTENU */}
      <div className="contact-container">
        <h2>Contact</h2>
        <p>Un projet ? Une question ? N’hésitez pas à me contacter</p>
        <div className="contact-line"></div>

        <div className="contact-content">

          {/* FORMULAIRE */}
          <form className="contact-form">
            <input type="text" placeholder="Votre nom" />
            <input type="email" placeholder="Votre adresse email" />
            <input type="text" placeholder="Sujet" />
            <textarea placeholder="Votre message"></textarea>
            <button type="submit">Envoyer</button>
          </form>

          {/* INFOS */}
          <div className="contact-info">
            <h3>Mes coordonnées</h3>
            <p>📍 40 Rue Laure Diebold<br />69009 Lyon, France</p>
            <p>📞 06 20 30 40 50</p>
            <p>✉️ john.doe@gmail.com</p>

            <iframe
              title="Google Map"
              src="https://www.google.com/maps?q=40%20Rue%20Laure%20Diebold%2069009%20Lyon&output=embed"
              loading="lazy"
            ></iframe>
          </div>

        </div>
      </div>

    </div>
  );
}
