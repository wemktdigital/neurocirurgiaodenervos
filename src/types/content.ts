export interface TextSegment {
  text: string;
  href?: string;
  bold?: boolean;
  italic?: boolean;
}

export type ContentBlock =
  | { type: 'heading'; level: 2 | 3 | 4; text: string }
  | { type: 'paragraph'; segments: TextSegment[] }
  | { type: 'list'; ordered?: boolean; items: TextSegment[][] }
  | { type: 'image'; src: string; alt: string; width: number; height: number }
  | { type: 'cta'; label: string; href: string };

export interface ClinicalEntry {
  slug: string;
  title: string;
  cardExcerpt: string;
  seoDescription: string;
  videos: { id: string; title: string }[];
  blocks: ContentBlock[];
}
