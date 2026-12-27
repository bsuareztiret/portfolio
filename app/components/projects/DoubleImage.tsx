import Image from "next/image";
import { assetPath } from "../../lib/paths";

type Props = {
  images: {
    src: string;
    alt: string;
    caption?: string;
  }[];
  layout?: "equal" | "asymmetric";
};

export default function DoubleImage({
  images,
  layout = "equal",
}: Props) {
  return (
    <div className={`project-double-image project-double-image--${layout}`}>
      {images.map((image, index) => (
        <figure key={`${image.src}-${index}`}>
          <Image loading="eager" src={assetPath(image.src)} alt={image.alt} width={2000} height={2000} />

          {image.caption && (
            <figcaption>{image.caption}</figcaption>
          )}
        </figure>
      ))}
    </div>
  );
}
