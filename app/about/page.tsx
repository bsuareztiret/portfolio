import Link from "next/link";

export default function AboutPage() {
  return (
    <main className="about-page">

      <section className="about-hero" id="01">
        <p className="eyebrow">/ ABOUT</p>

        <h1>
          Un esprit curieux<span className="title-dot">{`.`}</span>
          <br />
          La stabilité en mouvement<span className="title-dot">{`.`}</span>
        </h1>

        <p className="about-lead">
          {`Il est parfois plus efficace de contourner un problème.
            Quand se n'est pas possible, alors la meilleur solution
            reste la segmentation, plus facile à appréhender.`}
        </p>
      </section>

      <section className="about-introduction">
        <p className="section-index">01 — QUI JE SUIS</p>

        <div className="about-introduction-content">
          <h2>
            Je ne prétends pas tout savoir<span className="title-dot">{`.`}</span>
            <br />
            {`Et c'est très bien comme ça`}<span className="title-dot">{`.`}</span>
          </h2>

          <div className="about-copy">
            <p>
              {`Rester curieux me permet d'appercevoir un autre de point
                de vue au détour d'une conversation. C'est parfois dans
                ces moments là, que l'on trouve des solutions complètement inatendues et créatives.`}
            </p>

            <p>
              {`Cette ouverture d'esprit m'a souvent permis de mieux m'intégrer
                au sein d'une équipe. Faire le pont entre des vérités qui s'opposent,
                est pour moi une des expérience les plus enrichissante qui soit.`}
            </p>
          </div>
        </div>
      </section>

      <section className="about-philosophy" id="philosophy">
        <p className="eyebrow">My philosophy</p>

        <h2>
          Apprendre.
          <span>Explorer.</span>
          Transmettre.
        </h2>

        <p>
          {`Apprendre consolide. Explorer découvre. Transmettre fait les deux.`}
        </p>
      </section>

      <section className="about-method" id="travailler">
        <p className="section-index">02 — MA MANIÈRE DE TRAVAILLER</p>

        <h2>
          Je préfère comprendre avant de vouloir apporter des réponses<span className="title-dot">.</span>
        </h2>

        <div className="method-list">
          <article>
            <span>01</span>
            <div>
              <h3>Écouter<span className="title-dot">.</span></h3>
              <p>
                {`Dans un monde avec tant de possible il est important pour moi
                  de me baigner dans les idées. D'observer l'environnement qui fera
                  grandire le projet.`}
                {/*Prendre le temps de comprendre la demande, le contexte
                et les personnes avec qui je travaille. Chaque projet
                commence par une rencontre et une bonne dose de curiosité.*/}
              </p>
            </div>
          </article>

          <article>
            <span>02</span>
            <div>
              <h3>Comprendre<span className="title-dot">.</span></h3>
              <p>
                {`Intégrer les objectifs, les contraites, les désirs et
                  les besoins. Il coule alors de source de rendre le projet
                  le plus juste et le plus pérenne qui soit.`}
                {/*{`Observer ce qui existe déjà, identifier les forces,
                les besoins et les contraintes. J'aime comprendre
                comment les choses fonctionnent avant de chercher
                à les faire évoluer.`}*/}
              </p>
            </div>
          </article>

          <article>
            <span>03</span>
            <div>
              <h3>Contribuer<span className="title-dot">.</span></h3>
              <p>
                {`Après la receptivité, il est temps de proposer. De voir où
                  l'on peut se recontrer. De trouveau le terreau commun qui
                  nous permettra de grandir ensemble.`}
                {/*{`Mettre mes compétences au service du projet, mais aussi
                  partager mes idées. J'aime pouvoir proposer, poser
                  des questions et apporter un regard différent.`}*/}
              </p>
            </div>
          </article>

          <article>
            <span>04</span>
            <div>
              <h3>Construire<span className="title-dot">.</span></h3>
              <p>
                {`C'est le temps de faire naître cette idée.
                  Avec ce qui est possible aujourd'hui et
                  pourquoi planifier ce qui sera possible demain.`}
                {/*{`Passer des idées à quelque chose de concret. Avancer
                  ensemble, chercher des solutions, apprendre en chemin
                  et ne pas avoir peur de reconnaître ce qu'il reste
                  à découvrir.`}*/}
              </p>
            </div>
          </article>
        </div>
      </section>

      <section className="about-background" id="parcours">
        <p className="section-index">03 — MON PARCOURS</p>

        <h2>Des routes qui finissent par se croiser<span className="title-dot">.</span></h2>

        <div className="about-copy">
          <p>
            {`Mon parcours a commencé par un bachelier en
            publicité, où j'ai développé mon intérêt pour
            la communication et le langage visuel.`}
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
          Liberté dans le parcours.
          <span>Engagé dans les projets.</span>
        </h2>

        <p>
          {`Je ne cherche pas forcément à suivre une ligne
        toute tracée. Je préfère être curieux, rencontrer
        de nouvelles personnes et m'investir dans des
        projets qui font du sens.`}
        </p>

        <Link href="/#contact" className="text-link">
          Et si on construisait quelque chose ensemble ?
          <span>↗</span>
        </Link>
      </section>

    </main>
  );
}
