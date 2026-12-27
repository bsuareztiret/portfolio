
import { Suspense } from "react";
import { notFound } from "next/navigation";

import notes from "@/content/playground/notes.json";
import type { FieldNote } from "@/app/components/playground/playground-types";
import Link from "next/link";

const allNotes = notes as FieldNote[];

type Props = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return allNotes.map((note) => ({
    slug: note.slug,
  }));
}

export default function FieldNotePage({ params }: Props) {
  return (
    <Suspense
      fallback={
        <main className="field-note-page">
          <p>Préparation de la note...</p>
        </main>
      }
    >
      <FieldNoteContent params={params} />
    </Suspense>
  );
}

async function FieldNoteContent({ params }: Props) {
  const { slug } = await params;

  const note = allNotes.find((item) => item.slug === slug);

  if (!note) {
    notFound();
  }

  return (
    <main className="field-note-page" id="top">
      <header className="field-note-header">
        <Link href="/playground/" className="field-note-back">
          ← Retour au Playground
        </Link>

        <div className="field-note-page-meta">
          <span>{note.category}</span>
          <span>{note.date}</span>
        </div>

        <h1>{note.title}<span>.</span></h1>

        <p className="field-note-lead">
          {note.excerpt}
        </p>
      </header>

      <article className="field-note-article">
        <div className="field-note-article-index">
          FIELD NOTE / {note.slug.toUpperCase()}
        </div>

        <div className="field-note-article-content">
          {note.content.map((paragraph, index) => (
            <p key={index}>{paragraph}</p>
          ))}
        </div>
      </article>

      <footer className="field-note-page-footer">
        <p>Une idée en entraîne souvent une autre.</p>

        <Link href="/playground/">
          Retourner explorer <span>↗</span>
        </Link>
      </footer>
    </main>
  );
}
