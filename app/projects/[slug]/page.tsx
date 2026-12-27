import { Suspense } from "react";
import { notFound } from "next/navigation";
import Link from "next/link";

import ProjectRenderer from "@/app/components/projects/ProjectRenderer";
import type { ProjectData } from "@/app/components/projects/project-types";

import jeremy from "@/content/projects/jeremy-bocquet.json";
import ded from "@/content/projects/ded-design.json";
import reiki from "@/content/projects/reiki-beny.json";

const projects: Record<string, ProjectData> = {
  "jeremy-bocquet": jeremy as ProjectData,
  "ded-design": ded as ProjectData,
  "reiki-beny": reiki as ProjectData
};

export function generateStaticParams() {
  return Object.keys(projects).map((slug) => ({
    slug,
  }));
}

type Props = {
  params: Promise<{
    slug: string;
  }>;
};

// La page principale reste synchrone.
export default function ProjectPage({ params }: Props) {
  return (
    <Suspense
      fallback={
        <main className="project-page">
          <p>Préparation du projet...</p>
        </main>
      }
    >
      <ProjectContent params={params} />
    </Suspense>
  );
}

// Seul ce composant attend les paramètres.
async function ProjectContent({ params }: Props) {
  const { slug } = await params;
  const project = projects[slug];

  if (!project) {
    notFound();
  }

  return (
    <main className="project-page">
      <header className="project-header">
        <div className="project-header-top">
          <span>{project.category}</span>
          <span>{project.year}</span>
        </div>

        <h1>{project.title}</h1>

        <div className="project-header-bottom">
          <p>{project.introduction}</p>

          <div className="project-role">
            <span>Contribution</span>
            <strong>{project.role}</strong>
          </div>
        </div>
      </header>

      <ProjectRenderer modules={project.modules} />

      <footer className="project-footer">
        <div>
          <span className="project-eyebrow">
            Découvrir le projet
          </span>
          <h2>{project.title}</h2>
        </div>

        {project.website && (
          <Link
            href={project.website}
            target="_blank"
            rel="noreferrer"
            className="project-website-link"
          >
            Visiter le site ↗
          </Link>
        )}

        <Link href="/#projects" className="project-back-link">
          ← Retour aux projets
        </Link>
      </footer>
    </main>
  );
}
