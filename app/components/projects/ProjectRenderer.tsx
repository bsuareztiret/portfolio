import type { ProjectModule } from "./project-types";

import ProjectIntro from "./ProjectIntro";
import ProjectHero from "./ProjectHero";
import DoubleImage from "./DoubleImage";
import ImageText from "./ImageText";
import ImageGallery from "./ImageGallery";
import ProjectText from "./ProjectText";
import ProjectQuote from "./ProjectQuote";
import ContentSystemDiagram from "./ContentSystemDiagram";

type Props = {
  modules: ProjectModule[];
};

export default function ProjectRenderer({ modules }: Props) {
  return (
    <div className="project-modules">
      {modules.map((module, index) => {
        switch (module.type) {
          case "intro":
            return <ProjectIntro key={index} {...module} />;

          case "hero":
            return <ProjectHero key={index} {...module} />;

          case "doubleImage":
            return <DoubleImage key={index} {...module} />;

          case "imageText":
            return <ImageText key={index} {...module} />;

          case "gallery":
            return <ImageGallery key={index} {...module} />;

          case "text":
            return <ProjectText key={index} {...module} />;

          case "quote":
            return <ProjectQuote key={index} {...module} />;

          case "contentSystem":
            return <ContentSystemDiagram key={index} />;

          default:
            return null;
        }
      })}
    </div>
  );
}
