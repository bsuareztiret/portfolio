import Link from "next/link";
import type { Experiment } from "./playground-types";
import BreathingVisual from "./BreathingVisual";

type Props = {
  experiment: Experiment;
};

const statusLabels = {
  idea: "À explorer",
  "in-progress": "En cours",
  completed: "Terminé",
};

export default function ExperimentCard({ experiment }: Props) {
  const {
    slug,
    title,
    description,
    category,
    status,
    href,
    featured,
    date,
    updatedAt,
    note,
    technologies,
  } = experiment;

  const content = (
    <>
      <div className="experiment-card-top">
        <span className="experiment-category">{category}</span>

        <span className={`experiment-status status-${status}`}>
          {statusLabels[status]}
        </span>
      </div>

      <div className="experiment-card-content">
        <h3>{title}</h3>
        <p>{description}</p>

        {note && (
          <p className="experiment-note">
            {note}
          </p>
        )}
      </div>

      {slug === "breathing-session" && (
        <div className="breathing-visual-wrap">
          <BreathingVisual />
        </div>
      )}

      <div className="experiment-card-bottom">
        <div className="experiment-details">
          {date && <span>{date}</span>}
          {updatedAt && <span>{updatedAt}</span>}
        </div>

        {technologies && technologies.length > 0 && (
          <div className="experiment-technologies">
            {technologies.map((technology) => (
              <span key={technology}>{technology}</span>
            ))}
          </div>
        )}

        {href && (
          <span className="experiment-card-link">
            Découvrir <span>↗</span>
          </span>
        )}
      </div>
    </>
  );

  const className = `experiment-card ${
    featured ? "experiment-card--featured" : ""
  }`;

  if (href) {
    return (
      <Link href={href} className={className}>
        {content}
      </Link>
    );
  }

  return <article className={className}>{content}</article>;
}
