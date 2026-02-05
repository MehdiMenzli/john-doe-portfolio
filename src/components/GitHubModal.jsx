import { useEffect, useState } from "react";
import "../styles/githubmodal.css";

export default function GithubModal({ onClose }) {
  const [profile, setProfile] = useState(null);

  useEffect(() => {
    fetch("https://api.github.com/users/github-johndoe")
      .then(res => res.json())
      .then(data => setProfile(data));
  }, []);

  if (!profile) return null;

  return (
    <div className="github-modal-overlay">
      <div className="github-modal">

        {/* HEADER */}
        <div className="github-modal-header">
          <h2>Mon profil GitHub</h2>
          <button className="close-btn" onClick={onClose}>×</button>
        </div>

        {/* BODY */}
        <div className="github-modal-body">

          <div className="github-left">
            <img
              src={profile.avatar_url}
              alt="Avatar GitHub"
              className="github-avatar"
            />
          </div>

          <div className="github-right">
            <p><strong>👤</strong> <a href={profile.html_url} target="_blank" rel="noreferrer">{profile.name}</a></p>
            <p><strong>📍</strong> {profile.location || "Non renseigné"}</p>
            <p className="bio">{profile.bio}</p>
            <p><strong>📦 Repositories :</strong> {profile.public_repos}</p>
            <p><strong>👥 Followers :</strong> {profile.followers}</p>
            <p><strong>➡️ Following :</strong> {profile.following}</p>
          </div>

        </div>

        {/* FOOTER */}
        <div className="github-modal-footer">
          <button onClick={onClose}>Fermer</button>
        </div>

      </div>
    </div>
  );
}
