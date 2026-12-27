import Image from "next/image";

type Props = {
  image: string;
  alt: string;
  title: string;
  text: string;
  imagePosition?: "left" | "right";
};

export default function ImageText({
  image,
  alt,
  title,
  text,
  imagePosition = "left",
}: Props) {
  return (
    <section
      className={`project-image-text project-image-text--${imagePosition}`}
    >
      <div className="project-image-text-media">
        <Image loading="eager" src={image} alt={alt} width={2000} height={2000} />
      </div>

      <div className="project-image-text-content">
        <h2>{title}</h2>
        <p>{text}</p>
      </div>
    </section>
  );
}
