export interface Photo {
  _id: string;
  title: string;
  image: string;
  description?: string;
  story?: string;
  location?: string;
  category: string;
}

export interface Category {
  _id: string;
  title: string;
  slug: { current: string };
  description?: string;
  image: string;
}

// export interface CategoryData {
//   title?: string;
//   description?: string;
//   photos: Photo[];
// }

export interface CategoryData {
  title: string;
  description: string;
  photos: {
    _id: string;
    title: string;
    image: string;
    slug: { current: string };
    description?: string;
    story?: string;
    location?: string;
    category: string; // ← THIS MUST EXIST
  }[];
}

export interface HeroSlide {
  _id: string;
  title: string;
  image: string;
  displayText?: {
    mainTitle: string;
    subtitle: string;
  };
}

export interface Video {
  _id: string;
  title: string;
  description?: string;
  videoUrl?: string;
  thumbnailUrl?: string;
  category?: string;
  story?: string;
}
export interface SiteSettings {
  contactEmail: string;
  contactPhone: string;
  address: string;
}

export interface Author {
  name?: string;
  bio?: string;
  image?: string;
  specialization?: string;
  yearsOfExperience?: number;
  achievements?: Array<{ title: string; description: string; year: number }>;
  awards?: Array<{ title: string; year: number }>;
  publications?: Array<{ title: string; url?: string; year: number }>;
}

export interface ParallaxSectionProps {
  children: React.ReactNode;
  backgroundImage?: string;
  offset?: number;
  className?: string;
}
