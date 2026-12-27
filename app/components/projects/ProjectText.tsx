type Props = {
  eyebrow?: string;
  title?: string;
  text: string;
};

export default function ProjectText({
  eyebrow,
  title,
  text,
}: Props) {
  return (
    <section className="project-text">
      {eyebrow && (
        <p className="project-eyebrow">{eyebrow}</p>
      )}

      {title && <h2>{title}</h2>}

      <p>{text}</p>
    </section>
  );
}
