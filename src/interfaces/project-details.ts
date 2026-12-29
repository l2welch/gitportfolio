export interface ProjectImage {
  src: string;
  caption?: string;
  transitionToNext?: {
    title?: string;
    text: string;
    fit?: 'cover' | 'contain';
  };
}

export interface ProjectSection {
  title: string;
  text?: string;
  images?: ProjectImage[];
  subsections?: ProjectSection[];
}

export interface ProjectDetails {
  subtitle?: string;
  overview?: string;
  heroImage?: string;
  sections?: ProjectSection[];
}
