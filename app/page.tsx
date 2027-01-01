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
            Créativité · Technologie · Connecté
          </p>

          <h1 className="display-title hero-title">
            Un esprit
            <br />
            curieux<span className="title-dot">.</span>
            <br />
            Prêt à construire<span className="title-dot">.</span>
          </h1>

          <p className="hero-intro">
            {`Salut moi c'est Beny. Ça c'est mon protfolio. Bienvenue.`}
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
            construire<span className="title-dot">.</span>
          </h2>
        </div>

        <div className="intro-text">
          <p>
            {`J'aime explorer, apprendre
            et faire des liens entre des univers qui ne se croisent
            pas toujours. À choisir je préfère éviter les obstacles.
            Mais je n'ai pas peur d'être frontale si il le faut.
            `}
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
              et une même envie : concrétiser une direction.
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
            Écouter<span className="accent">.</span>
            <br />
            Comprendre<span className="accent">.</span>
            <br />
            Contribuer<span className="accent">.</span>
            <br />
            Construire<span className="accent">.</span>
          </h2>

          <p className="approach-copy">
            {`Être réceptif sur la directions à prendre permet
              d'être plus juste dans la proposition.`}
            {/*{`J'aime prendre le temps de comprendre un projet,
            observer ce qui existe déjà et identifier comment
            je peux y apporter quelque chose.`}*/}
          </p>
        </div>

        <div className="approach-list method-links">
          <Link href="/about/#01" className="approach-item method-link">
            <h3>À PROPOS</h3>
            <span className="method-number">01 ↗</span>
          </Link>

          <Link href="/about/#philosophy" className="method-link">
            <h3>UNE PENSÉE</h3>
            <span className="method-number">02 ↗</span>
          </Link>

          <Link href="/about/#travailler" className="method-link">
            <h3>LE TRAVAIL</h3>
            <span className="method-number">03 ↗</span>
          </Link>

          <Link href="/about/#parcours" className="method-link">
            <h3>MON PARCOURS</h3>
            <span className="method-number">04 ↗</span>
          </Link>
        </div>
        {/*<div className="approach-list">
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
            <Link href="/about/" className="home-about-link">
            <span>Construire</span>
            <span className="eyebrow">04</span>
            </Link>
          </div>*/}

        {/*</div>*/}
      </section>

      {/* ABOUT */}

      {/*<section className="container home-about">
        <div className="home-about-label">
          <span>Un peu plus sur moi</span>
          <span>EN SAVOIR PLUS</span>
        </div>

        <div className="home-about-content">
          <h2>
            Un mélange entre
            <br />
            receptivité &
            <span>expansion.</span>
          </h2>

          <p>
            {`Si tu veux en apprendre un peu plus sur ma façon de travailler ça se passe ici.`}
          </p>

          <Link href="/about/" className="home-about-link">
            Faire connaissance
            <span>↗</span>
          </Link>
        </div>
      </section>*/}

      {/* PLAYGROUND */}
      <section className="container">
        <Link href="/playground/" className="playground-teaser">

          <div className="playground-content">
            <p className="eyebrow">
              {`04 – C'EST QUOI LA SUITE?`}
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
