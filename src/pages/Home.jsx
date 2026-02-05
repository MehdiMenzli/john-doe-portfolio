import { useEffect, useState } from "react";
import "../styles/main.css";
import aboutImg from "../assets/images/john-doe-about.jpg";
import GithubModal from "../components/GitHubModal";

function Home() {
const [showModal, setShowModal] = useState(false);
const [githubData, setGithubData] = useState(null);

useEffect(() => {
fetch("https://api.github.com/users/github-johndoe")
.then((res) => res.json())
.then((data) => setGithubData(data))
.catch((err) => console.error(err));
}, []);

return (
<>
{/* --- SECTION HERO --- */}
<section className="hero">
<div className="hero-overlay">
<h1>Bonjour, je suis John Doe</h1>
<h2>Développeur web full stack</h2>

<button
className="btn-primary"
onClick={() => setShowModal(true)}
>
En savoir plus
</button>
</div>
</section>

{/* --- MODALE GITHUB --- */}
{showModal && githubData && (
<GithubModal
githubData={githubData}
onClose={() => setShowModal(false)}
/>
)}

{/* --- SECTION ABOUT & SKILLS --- */}
<section className="about-skills">
<div className="container">
{/* À PROPOS */}
<div className="left">
<h3>A propos de moi</h3>
<img src={aboutImg} alt="Portrait de John Doe" />

<p>
Lorem ipsum dolor sit amet consectetur adipisicing elit.
 Expedita corporis iusto iste nesciunt ullam alias esse voluptas dignissimos cumque perspiciatis,
  repellat illo, dolorum aperiam deserunt non nobis omnis et recusandae.
</p>
<p>
Lorem ipsum dolor sit, amet consectetur adipisicing elit.
 Reiciendis repudiandae minima qui tempore. Quaerat, dolorem! Iure tenetur sunt nemo culpa accusamus,
  nulla, inventore rerum ad a, illum deserunt excepturi repudiandae.
</p>
</div>

{/* COMPÉTENCES */}
<div className="right">
<h3>Mes compétences</h3>

<div className="skill">
<span>HTML5 90%</span>
<div className="bar">
<div className="fill html"></div>
</div>
</div>

<div className="skill">
<span>CSS3 80%</span>
<div className="bar">
<div className="fill css"></div>
</div>
</div>

<div className="skill">
<span>JavaScript 70%</span>
<div className="bar">
<div className="fill js"></div>
</div>
</div>

<div className="skill">
<span>PHP 60%</span>
<div className="bar">
<div className="fill php"></div>
</div>
</div>

<div className="skill">
<span>React 50%</span>
<div className="bar">
<div className="fill react"></div>
</div>
</div>
</div>
</div>
</section>
</>
);
}

export default Home;