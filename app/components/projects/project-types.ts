export type ProjectModule =
  | {
    type: "intro";
    eyebrow?: string;
    title: string;
    text: string;
  }
  | {
    type: "hero";
    image: string;
    alt: string;
    caption?: string;
    layout?: "normal" | "wide" | "full";
  }
  | {
    type: "doubleImage";
    images: {
      src: string;
      alt: string;
      caption?: string;
    }[];
    layout?: "equal" | "asymmetric";
  }
  | {
    type: "imageText";
    image: string;
    alt: string;
    title: string;
    text: string;
    imagePosition?: "left" | "right";
  }
  | {
    type: "gallery";
    title?: string;
    images: {
      src: string;
      alt: string;
      caption?: string;
    }[];
  }
  | {
    type: "text";
    eyebrow?: string;
    title?: string;
    text: string;
  }
  | {
    type: "quote";
    text: string;
    author?: string;
  }
  | {
    type: "contentSystem";
  };


export type ProjectData = {
  title: string;
  category: string;
  role: string;
  year?: string;
  website?: string;
  introduction?: string;
  modules: ProjectModule[];
};
