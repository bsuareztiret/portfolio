
import Link from "next/link";
import type { FieldNote } from "./playground-types";

type FieldNotesProps = {
  notes: FieldNote[];
};

export default function FieldNotes({ notes }: FieldNotesProps) {
  return (
    <section className="field-notes">
      <div className="field-notes-heading">
        <div>
          <p className="eyebrow">Petit carnet ouvert</p>
          <h2>Notes de terrain<span className="title-dot">{`.`}</span></h2>
        </div>

        <p>
          {`Rien de très académique,
          juste des traces de ce qui attire mon attention.`}
        </p>
      </div>

      <div className="field-notes-list">
        {notes.map((note, index) => (
          <article className="field-note" key={note.slug}>
            <span className="field-note-number">
              {String(index + 1).padStart(2, "0")}
            </span>

            <div className="field-note-content">
              <div className="field-note-meta">
                <span>{note.category}</span>
                <span>{note.date}</span>
              </div>

              <h3>{note.title}</h3>
              <p>{note.excerpt}</p>

              <Link href={`/playground/notes/${note.slug}/`}>
                Lire la note <span>↗</span>
              </Link>
            </div>
          </article>
        ))}
      </div>

      {/*<p className="field-notes-outro">
        Still curious. Still figuring things out.
      </p>*/}
    </section>
  );
}
