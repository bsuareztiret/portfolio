
import Link from "next/link";
import { notFound } from "next/navigation";
import { RetentionVisual } from "../../../components/playground/RetentionVisual";

const experiments = {
  "breathing-session": {
    title: "Breathing Session",
    subtitle: "Un moment pour trouver un rythme",
    category: "EXPÉRIENCE INTERACTIVE",
    year: "2026",
    description:
      [
        "Breathing Session, litérallement \"séance de respiration\".",
        "Je voulais simplement me créer un outil.",
      ],
    details:
      [
        "Je souhaitais construire un carnet de bord pour aider chacun à explorer cette partie essentielle de nos vies qu'est la respiration. ",
        "L'idée était de pouvoir observer ses sensations corporelles pendant des phases de stress contrôlé, puis d'en garder une trace."
      ],
    goal:
      [
        "Le projet propose deux rythmes de respiration guidée : un rapide et un plus lent. ",
        "Il intègre également une phase de rétention respiratoire, poumons vides, suivie d'une grande inspiration et d'une phase de récupération de 15 secondes, poumons pleins."
      ],
    realization:
      [
        "Bâtir quelque chose de simple, efficace et intuitif. ",
        "Je voulais une interface sobre, capable de conserver l'historique des séances, de permettre leur export et leur import, et de laisser chacun responsable de ses propres données. ",
        "J'ai cherché à rendre les animations cohérentes et à les mettre au service de l'expérience, sans ajouter de distractions inutiles."
      ],
    tags: ["CSS", "Zustand", "JSON", "React", "TypeScript"],
    url: "https://bsuareztiret.github.io/breathing-session/",
  },
};

type ExperimentSlug = keyof typeof experiments;

export function generateStaticParams() {
  return Object.keys(experiments).map((slug) => ({ slug }));
}

export default async function ExperimentPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;

  if (!(slug in experiments)) {
    notFound();
  }

  const experiment = experiments[slug as ExperimentSlug];

  return (
    <main className="experiment-page">
      <div className="experiment-topline">
        <Link href="/playground/" className="back-link">
          ← Back to Playground
        </Link>
        <span>PLAYGROUND / EXPERIMENT</span>
      </div>

      <header className="experiment-hero">
        <p className="eyebrow">{experiment.category} · {experiment.year}</p>
        <h1>{experiment.title}</h1>
        <p className="experiment-subtitle">{experiment.subtitle}</p>

        <a
          href={experiment.url}
          target="_blank"
          rel="noopener noreferrer"
          className="experiment-launch"
        >
          {`Découvrir l'expérience`} <span>↗</span>
        </a>
      </header>

      <section className="experiment-visual">
        <RetentionVisual />
        <p>{`UNE EXPLORATION DU SOUFFLE À TRAVERS L'OBSERVATION DE SOIN`}</p>
      </section>

      <section className="experiment-content">
        <div className="experiment-intro">
          <span className="eyebrow">01 — {`L'IDÉE`}</span>
          <p className="experiment-lead">
            {experiment.description[1]}
          <br/>
            {experiment.description[0]}
          </p>
        </div>

        <div className="experiment-details">
          <div>
            <span className="eyebrow">02 — {`L'APPROCHE`}</span>
            <p>{experiment.details}</p>
          </div>
          <div>
            <span className="eyebrow">03 — {`L'OBJECTIF`}</span>
            <p>{experiment.goal}</p>
          </div>
          <div>
            <span className="eyebrow">04 — {`LA CONSTRUCTION`}</span>
            <p>{experiment.realization}</p>
          </div>
        </div>
      </section>

      <section className="experiment-bottom">
        <div>
          <span className="eyebrow">EXPLORATION</span>
          <div className="experiment-tags">
            {experiment.tags.map((tag) => (
              <span key={tag}>{tag}</span>
            ))}
          </div>
        </div>

        <a
          href={experiment.url}
          target="_blank"
          rel="noopener noreferrer"
          className="experiment-launch"
        >
          Visiter Breathing Session ↗
        </a>
      </section>

      <footer className="experiment-footer">
        <Link href="/playground/">← More experiments</Link>
        {/*<span>BENY. / PLAYGROUND</span>*/}
      </footer>
    </main>
  );
}
