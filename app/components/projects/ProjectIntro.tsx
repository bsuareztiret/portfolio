type Props = {
  eyebrow?: string;
  title: string;
  text: string;
};

export default function ProjectIntro({
  eyebrow,
  title,
  text,
}: Props) {
  return (
    <section className="project-intro">
      {eyebrow && (
        <p className="project-eyebrow">{eyebrow}</p>
      )}

      <h2>{title}</h2>

      <p className="project-intro-text">{text}</p>
    </section>
  );
}
