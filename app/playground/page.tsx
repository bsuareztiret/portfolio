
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
        <p className="eyebrow">/ PLAYGROUND</p>

        <h1>
          Un espace de
          <br />
          {`recherche`}<span className="title-dot">{`.`}</span>
        </h1>

        <p className="playground-page-intro">
          {`Un atelier ouvert. Des idées, des essais et des choses
          qui prennent forme. Certaines sont encore en chantier,
          d'autres attendent simplement le bon moment.`}
        </p>

        <span className="playground-page-note">
          EXPLORE · EXPERIMENTE · RÉPÈTE
        </span>
      </section>

      <section className="playground-experiments">
        <div className="playground-section-heading">
          <div>
            <p className="eyebrow">MON ÉTABLI</p>
            <h2>En progressions<span className="title-dot">{`.`}</span></h2>
          </div>
          <p>
            {`Pas forcément des projets finis.
            Des petites aventures.`}
          </p>

        </div>

        <PlaygroundRenderer experiments={experiments} />
        <FieldNotes notes={notes as FieldNote[]} />
      </section>

      <section className="playground-closing">
        <p className="eyebrow">{`C'EST QUOI LA SUITE?`}</p>
        <h2>
          {`Il y a toujours `}
          {`quelque chose à explorer`}<span className="title-dot">{`.`}</span>
        </h2>
      </section>
    </main>
  );
}
