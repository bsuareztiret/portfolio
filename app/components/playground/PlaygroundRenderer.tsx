
import type { Experiment } from "./playground-types";
import ExperimentCard from "./ExperimentCard";

type Props = {
  experiments: Experiment[];
};

export default function PlaygroundRenderer({ experiments }: Props) {
  const featuredExperiments = experiments.filter(
    (experiment) => experiment.featured
  );

  const otherExperiments = experiments.filter(
    (experiment) => !experiment.featured
  );

  return (
    <div className="playground-layout">
      {featuredExperiments.length > 0 && (
        <div className="playground-featured">
          {featuredExperiments.map((experiment) => (
            <ExperimentCard
              key={experiment.slug}
              experiment={experiment}
            />
          ))}
        </div>
      )}

      {otherExperiments.length > 0 && (
        <div className="playground-grid">
          {otherExperiments.map((experiment) => (
            <ExperimentCard
              key={experiment.slug}
              experiment={experiment}
            />
          ))}
        </div>
      )}
    </div>
  );
}
