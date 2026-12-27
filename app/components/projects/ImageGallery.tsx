import Image from "next/image";
import { assetPath } from "../../lib/paths";

type Props = {
  title?: string;
  images: {
    src: string;
    alt: string;
    caption?: string;
  }[];
};

export default function ImageGallery({
  title,
  images,
}: Props) {
  return (
    <section className="project-gallery">
      {title && <h2>{title}</h2>}

      <div className="project-gallery-grid">
        {images.map((image, index) => (
          <figure key={`${image.src}-${index}`}>
            <Image loading="eager" src={assetPath(image.src)} alt={image.alt} width={2000} height={2000} />

            {image.caption && (
              <figcaption>{image.caption}</figcaption>
            )}
          </figure>
        ))}
      </div>
    </section>
  );
}
