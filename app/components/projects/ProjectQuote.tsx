type Props = {
  text: string;
  author?: string;
};

export default function ProjectQuote({
  text,
  author,
}: Props) {
  return (
    <figure className="project-quote">
      <blockquote>“{text}”</blockquote>

      {author && <figcaption>{author}</figcaption>}
    </figure>
  );
}
