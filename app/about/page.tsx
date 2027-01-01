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
          {`
            Il est parfois plus efficace de contourner un problème.
            Quand ce n'est pas possible, la meilleure solution reste
            la segmentation : une manière de rendre les choses plus faciles à appréhender.
          `}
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
              {`
                Rester curieux me permet d'entrevoir d'autres points de vue au
                détour d'une conversation. C'est parfois dans ces moments-là que
                l'on trouve des solutions complètement inattendues et créatives.
              `}
            </p>

            <p>
              {`
                Cette ouverture d'esprit m'a souvent permis de mieux m'intégrer
                au sein d'une équipe. Faire le pont entre des vérités qui s'opposent
                est, pour moi, l'une des expériences les plus enrichissantes qui soient.
              `}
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
                {`
                  Dans un monde où les possibilités sont nombreuses, il est
                  important pour moi de m'immerger dans les idées et d'observer
                  l'environnement dans lequel le projet va grandir.
                `}
              </p>
            </div>
          </article>

          <article>
            <span>02</span>
            <div>
              <h3>Comprendre<span className="title-dot">.</span></h3>
              <p>
                {`
                  Intégrer les objectifs, les contraintes, les désirs et
                  les besoins. C'est ainsi que l'on peut donner au
                  projet une direction juste et pérenne.
                `}
              </p>
            </div>
          </article>

          <article>
            <span>03</span>
            <div>
              <h3>Contribuer<span className="title-dot">.</span></h3>
              <p>
                {`
                  Après l'écoute vient le temps de proposer. De voir
                  où nos idées peuvent se rencontrer. De trouver le
                  terreau commun qui nous permettra de grandir ensemble.
                `}
              </p>
            </div>
          </article>

          <article>
            <span>04</span>
            <div>
              <h3>Construire<span className="title-dot">.</span></h3>
              <p>
                {`
                  C'est le moment de donner vie à cette idée. Avec ce
                  qui est possible aujourd'hui, tout en imaginant et
                  en planifiant ce qui le sera demain
                `}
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
            {`J'ai ensuite rejoint 42 Belgium pour découvrir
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
