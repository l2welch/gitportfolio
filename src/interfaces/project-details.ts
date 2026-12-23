export interface ProjectImage {
  src: string;
  caption?: string;
}

export interface ProjectSection {
  title: string;
  text?: string;
  images?: ProjectImage[];
}

export interface ProjectDetails {
  subtitle?: string;
  overview?: string;
  heroImage?: string;
  sections?: ProjectSection[];
}
