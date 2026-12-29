export interface ProjectImage {
  src: string;
  caption?: string;
  fit?: 'cover' | 'contain';
  transitionToNext?: {
    title?: string;
    text: string;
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
