import Link from "next/link";

export default function AboutPage() {
  return (
    <main className="about-page">

      <section className="about-hero">
        <p className="eyebrow">A little about me</p>

        <h1>
          Curieux par nature.
          <span>En mouvement par envie.</span>
        </h1>

        <p className="about-lead">
          {`J'aime explorer, apprendre et faire des liens
          entre des univers qui ne se croisent pas toujours.`}
        </p>
      </section>

      <section className="about-introduction">
        <p className="section-index">01 — QUI JE SUIS</p>

        <div className="about-introduction-content">
          <h2>
            Je ne prétends pas tout savoir.
            <span>{`Et c'est très bien comme ça.`}</span>
          </h2>

          <div className="about-copy">
            <p>
              {`Je suis curieux de nature. J'aime explorer,
              apprendre et faire des liens entre des univers
              qui ne se croisent pas toujours.`}
            </p>

            <p>
              {`Je ne prétends pas tout savoir, mais j'aime
              chercher, comprendre et trouver ma place dans
              une équipe. Ce qui me motive, c'est de
              construire quelque chose ensemble.`}
            </p>
          </div>
        </div>
      </section>

      <section className="about-philosophy">
        <p className="eyebrow">My philosophy</p>

        <h2>
          Apprendre.
          <span>Explorer.</span>
          Transmettre.
        </h2>

        <p>
          {`Celui qui croit savoir n'apprend plus.
            Alors gardons l'esprit ouvert.`}
        </p>
      </section>

      <section className="about-method">
        <p className="section-index">02 — MA MANIÈRE DE TRAVAILLER</p>

        <h2>
          Je préfère comprendre avant de vouloir apporter des réponses.
        </h2>

        <div className="method-list">
          <article>
            <span>01</span>
            <div>
              <h3>Écouter.</h3>
              <p>
                Prendre le temps de comprendre la demande, le contexte
                et les personnes avec qui je travaille. Chaque projet
                commence par une rencontre et une bonne dose de curiosité.
              </p>
            </div>
          </article>

          <article>
            <span>02</span>
            <div>
              <h3>Comprendre.</h3>
              <p>
                {`Observer ce qui existe déjà, identifier les forces,
                les besoins et les contraintes. J'aime comprendre
                comment les choses fonctionnent avant de chercher
                à les faire évoluer.`}
              </p>
            </div>
          </article>

          <article>
            <span>03</span>
            <div>
              <h3>Contribuer.</h3>
              <p>
                {`Mettre mes compétences au service du projet, mais aussi
                  partager mes idées. J'aime pouvoir proposer, poser
                  des questions et apporter un regard différent.`}
              </p>
            </div>
          </article>

          <article>
            <span>04</span>
            <div>
              <h3>Construire.</h3>
              <p>
                {`Passer des idées à quelque chose de concret. Avancer
                  ensemble, chercher des solutions, apprendre en chemin
                  et ne pas avoir peur de reconnaître ce qu'il reste
                  à découvrir.`}
              </p>
            </div>
          </article>
        </div>
      </section>

      <section className="about-background">
        <p className="section-index">03 — MON PARCOURS</p>

        <h2>Des chemins qui finissent par se croiser.</h2>

        <div className="about-copy">
          <p>
            {`Mon parcours a commencé par un bachelier en
            publicité, où j'ai développé mon intérêt pour
            la communication, les idées et le langage visuel.`}
          </p>

          <p>
            {`J'ai ensuite rejoint l'École 19 pour découvrir
            le développement informatique. J'y ai appris
            à coder, mais aussi à chercher par moi-même,
            à expérimenter et à aborder les problèmes
            autrement.`}
          </p>

          <p>
            {`Ce que j'ai particulièrement apprécié ?
            Les projets concrets, les échanges et cette
            émulation qui naît lorsqu'on apprend ensemble.`}
          </p>
        </div>
      </section>

      <section className="about-outro">
        <p className="eyebrow">{`What's next?`}</p>

        <h2>
          Libre dans mon parcours.
          <span>Engagé dans mes projets.</span>
        </h2>

        <p>
          {`Je ne cherche pas forcément à suivre une ligne
        toute tracée. Je préfère rester curieux, rencontrer
        de nouvelles personnes et m'investir dans des
        projets qui ont du sens.`}
        </p>

        <Link href="/#contact" className="text-link">
          Et si on construisait quelque chose ensemble ?
          <span>↗</span>
        </Link>
      </section>

    </main>
  );
}
