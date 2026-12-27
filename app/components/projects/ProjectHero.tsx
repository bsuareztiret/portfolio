import Image from "next/image";
import { assetPath } from "../../lib/paths";

type Props = {
  image: string;
  alt: string;
  caption?: string;
  layout?: "normal" | "wide" | "full";
};

export default function ProjectHero({
  image,
  alt,
  caption,
  layout = "wide",
}: Props) {
  return (
    <figure className={`project-hero project-hero--${layout}`}>
      <Image loading="eager" src={assetPath(image)} alt={alt} width={2000} height={2000} />

      {caption && (
        <figcaption>{caption}</figcaption>
      )}
    </figure>
  );
}
