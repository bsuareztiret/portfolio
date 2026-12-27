import Image from "next/image";
import Reveal from "./Reveal";
import Link from "next/link";
import { assetPath } from "./lib/paths";

const projects = [
  {
    number: "01",
    name: "Jérémy Bocquet",
    category: "Art, sound & culture",
    role: "Design + développement",
    href: "/projects/jeremy-bocquet/",
    image:
      "https://www.jeremybocquet.xyz/images/artsonore/Gribouillage-exquis/2.jpg",
    alt: "Création artistique de Jérémy Bocquet",
    style: "project-card--jeremy",
  },
  {
    number: "02",
    name: "DED Design",
    category: "Product design",
    role: "Développement",
    href: "/projects/ded-design/",
    image:
      "https://www.deddesigns.net/images/designs/drum/drum_tot.png",
    alt: "Produit modulaire DED Design",
    style: "project-card--ded",
  },
  {
    number: "03",
    name: "Reiki Beny",
    category: "Wellness & movement",
    role: "Design + développement",
    href: "/projects/reiki-beny/",
    image:
      "https://www.reikibeny.be/documents/img/shooting/AM_115.jpeg",
    alt: "Univers Reiki Beny",
    style: "project-card--reiki",
  },
];

export default function Home() {
  return (
    <main className="site-shell">
      {/* HERO */}
      <section className="container hero">
        <div className="hero-copy">
          <p className="eyebrow hero-kicker">
            Créativité · Technologie · Curiosité
          </p>

          <h1 className="display-title hero-title">
            Curieux
            <br />
            par nature.
            <br />
            <em>Prêt à construire.</em>
          </h1>

          <p className="hero-intro">
            {`J'aime explorer les idées, comprendre les choses et
              transformer les intuitions en projets concrets.`}
          </p>
        </div>

        <div className="hero-portrait">
          <span className="hero-ghost" aria-hidden="true">
            B
          </span>

          <Image
            src={assetPath("/BBB.jpg")}
            loading="eager"
            alt="Portrait de Beny"
            width={750}
            height={750}
          />

          <div className="hero-note">
            Open to good ideas ↗
          </div>
        </div>
      </section>

      {/* INTRODUCTION */}

      <Reveal>
      <section className="container intro-section">
        <div>
          <p className="eyebrow">01 — Une manière de voir</p>
          <h2 className="display-title intro-heading">
            Comprendre
            <br />
            avant de
            <br />
            construire.
          </h2>
        </div>

        <div className="intro-text">
          <p>
            {`Je suis curieux de nature. J'aime explorer, apprendre
            et faire des liens entre des univers qui ne se croisent
            pas toujours.`}
          </p>

          <p>
            {`Je ne prétends pas tout savoir, mais j'aime chercher,
            comprendre et trouver ma place dans une équipe.
            Ce qui me motive, c'est de construire quelque chose
            ensemble.`}
          </p>
        </div>
        </section>
      </Reveal>


      {/* PROJECTS */}
      <section id="projects" className="projects-section">
        <div className="container">

          <div className="projects-heading">
            <div>
              <p className="eyebrow">02 — Quelques explorations</p>
              <h2 className="display-title">
                Des idées,
                <br />
                devenues concrètes.
              </h2>
            </div>

            <p className="projects-description">
              Des univers différents, des intentions singulières
              et une même envie : donner forme aux idées.
            </p>
          </div>

          <div className="projects-grid">
            {projects.map((project) => (
              <Link
                key={project.number}
                href={project.href}
                className={`project-card ${project.style}`}
              >
                <div className="project-image">
                  <Image
                    src={project.image}
                    alt={project.alt}
                    width={1500}
                    height={1500}
                  />

                  <span className="project-view">
                    Voir le projet ↗
                  </span>
                </div>

                <div className="project-meta">
                  <span>
                    {project.number} / {project.category}
                  </span>

                  <span>{project.role}</span>
                </div>

                <div className="project-title-row">
                  <h3 className="project-title">
                    {project.name}
                  </h3>

                  <span className="project-arrow" aria-hidden="true">
                    ↗
                  </span>
                </div>
              </Link>
            ))}
          </div>

        </div>
      </section>


      {/* APPROACH */}
      <section className="container section-padding approach-section">
        <div>
          <p className="eyebrow">03 — Ma façon de travailler</p>

          <h2 className="display-title approach-title">
            Écouter.
            <br />
            Comprendre.
            <br />
            Contribuer.
            <br />
            Construire.
          </h2>

          <p className="approach-copy">
            {`J'aime prendre le temps de comprendre un projet,
            observer ce qui existe déjà et identifier comment
            je peux y apporter quelque chose.`}
          </p>
        </div>

        <div className="approach-list">
          <div className="approach-item">
            <span>Écouter</span>
            <span className="eyebrow">01</span>
          </div>

          <div className="approach-item">
            <span>Comprendre</span>
            <span className="eyebrow">02</span>
          </div>

          <div className="approach-item">
            <span>Contribuer</span>
            <span className="eyebrow">03</span>
          </div>

          <div className="approach-item">
            <span>Construire</span>
            <span className="eyebrow">04</span>
          </div>
        </div>
      </section>

      {/* ABOUT */}

      <section className="container home-about">
        <div className="home-about-label">
          <span>Un peu plus sur moi</span>
          <span>EN SAVOIR PLUS</span>
        </div>

        <div className="home-about-content">
          <h2>
            Derrière chaque projet,
            <span>une façon de voir les choses.</span>
          </h2>

          <p>
            {`Curieux de nature, j'aime apprendre, explorer et faire
            des liens entre des univers différents. Ce qui me motive
            avant tout, c'est de comprendre, de partager et de
            construire quelque chose ensemble.`}
          </p>

          <Link href="/about/" className="home-about-link">
            Faire connaissance
            <span>↗</span>
          </Link>
        </div>
      </section>

      {/* PLAYGROUND */}
      <section className="container">
        <Link href="/playground/" className="playground-teaser">

          <div className="playground-content">
            <p className="eyebrow">
              {`04 — A space for what's next`}
            </p>

            <h2 className="display-title">
              Toujours quelque chose
              <br />
              à explorer.
            </h2>

            <p>
              {`Des expérimentations, des idées en cours et des
                choses que j'ai simplement envie d'essayer.`}
            </p>

            <span className="eyebrow">
              Entrer dans le Playground ↗
            </span>
          </div>

          <span className="playground-symbol" aria-hidden="true">
            +
          </span>

        </Link>
      </section>


      {/* CONTACT */}

      <section className="contact-section" id="contact">
        <div className="contact-topline">
          <span>{`LET'S TALK`}</span>
          <span>OPEN TO OPPORTUNITIES</span>
        </div>

        <div className="contact-content">
          <p className="eyebrow">Une idée, un projet, une rencontre ?</p>

          <h2>
            Good ideas deserve
            <span>a chance.</span>
            Good work deserves
            <span>to be paid.</span>
          </h2>

          <p className="contact-description">
            {`Un projet, une collaboration ou simplement une envie
            d'échanger ? Je suis toujours partant pour découvrir
            de nouvelles idées et rencontrer de nouvelles personnes.`}
          </p>

          <a
            href="mailto:bsuarez-p@proton.me"
            className="contact-link"
          >
            Parlons-en
            <span>↗</span>
          </a>
        </div>

        <div className="contact-bottomline">
          {/*<span>BENY.</span>*/}
          <span>Brussels, Belgium</span>
        </div>
      </section>

    </main>
  );
}
