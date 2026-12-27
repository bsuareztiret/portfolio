export type ExperimentStatus =
  | "idea"
  | "in-progress"
  | "completed";

export type Experiment = {
  slug: string;
  title: string;
  description: string;
  category: string;
  status: ExperimentStatus;

  featured?: boolean;
  href?: string;
  image?: string;

  date?: string;
  updatedAt?: string;
  note?: string;
  technologies?: string[];
};

export type FieldNote = {
  slug: string;
  date: string;
  category: string;
  title: string;
  excerpt: string;
  content: string[];
};
