
import PlaygroundRenderer from "@/app/components/playground/PlaygroundRenderer";
import type { Experiment } from "@/app/components/playground/playground-types";
import type { FieldNote } from "@/app/components/playground/playground-types";

import FieldNotes from "@/app/components/playground/FieldNotes";

import notes from "@/content/playground/notes.json";
import experimentsData from "@/content/playground/experiments.json";

const experiments = experimentsData as Experiment[];

export default function PlaygroundPage() {
  return (
    <main className="playground-page">
      <section className="playground-page-hero">
        <p className="eyebrow">BENY. / PLAYGROUND</p>

        <h1>
          A space for
          <span>{`what's next.`}</span>
        </h1>

        <p className="playground-page-intro">
          {`Un atelier ouvert. Des idées, des essais et des choses
          qui prennent forme. Certaines sont encore en chantier,
          d'autres attendent simplement le bon moment.`}
        </p>

        <span className="playground-page-note">
          EXPLORE · EXPERIMENT · REPEAT
        </span>
      </section>

      <section className="playground-experiments">
        <div className="playground-section-heading">
          <div>
            <p className="eyebrow">THE WORKBENCH</p>
            <h2>Things in progress.</h2>
          </div>

          <p>
            {`Pas forcément des projets finis.
            Juste des choses qui méritent d'être explorées.`}
          </p>
        </div>

        <PlaygroundRenderer experiments={experiments} />
        <FieldNotes notes={notes as FieldNote[]} />
      </section>

      <section className="playground-closing">
        <p className="eyebrow">AND THE NEXT THING?</p>
        <h2>
          {`There's always`}
          <span>something to explore.</span>
        </h2>
      </section>
    </main>
  );
}
