import { createClient, SanityClient } from "@sanity/client";

const projectId = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID || "";
const dataset = process.env.NEXT_PUBLIC_SANITY_DATASET || "production";



let sanityClient: SanityClient | null = null;

// Lazy initialization of Sanity client
const getSanityClient = (): SanityClient | null => {
  if (sanityClient) return sanityClient;

  try {
    sanityClient = createClient({
      projectId,
      dataset,
      useCdn: true,
      apiVersion: "2025-01-01",
    });
    return sanityClient;
  } catch (error) {
    console.error("Failed to initialize Sanity client:", error);
    return null;
  }
};
type SanityQueryParams = Record<string, string | number | boolean | null>;

export const fetchFromSanity = async <T>(
  query: string,
  params: SanityQueryParams = {}
): Promise<T> => {
  const client = getSanityClient();
  if (!client) return [] as T;
  if (!client) {
    throw new Error("Sanity client not initialized");
  }

  try {
    return await client.fetch(query, params);
  } catch (error) {
    console.error("Sanity fetch error:", error);
    throw error;
  }
};

export default getSanityClient();

// GROQ Queries
export const COVER_IMAGES_QUERY = `
  *[_type == "coverImage"] | order(_createdAt desc) {
    _id,
    title,
    "image": image.asset->url,
    coverType,
    displayText {
      mainTitle,
      subtitle,
      ctaText,
      ctaLink
    },
    animationSettings {
      enableKenBurns,
      enableFade,
      zoomLevel
    }
  }
`;

export const CATEGORIES_QUERY = `
  *[_type == "category"] | order(title asc) {
    _id,
    title,
    slug,
    description,
    "image": image.asset->url
  }
`;

export const PHOTOS_BY_CATEGORY_QUERY = (slug: string) => `
  *[_type == "photo" && category->slug.current == "${slug}"] | order(_createdAt desc) {
    _id,
    title,
    "image": image.asset->url,
    description,
    location,
    "category": category->title,
    story
  }
`;

export const ALL_PHOTOS_QUERY = `
  *[_type == "photo"] | order(_createdAt desc) {
    _id,
    title,
    "image": image.asset->url,
    description,
    location,
    "category": category->title,
    story
  }
`;

export const VIDEOS_QUERY = `
  *[_type == "video"] | order(_createdAt desc) {
    _id,
    title,
    description,
    videoUrl,
    thumbnailUrl,
    "category": category->title,
    story
  }
`;

export const SITE_SETTINGS_QUERY = `
  *[_type == "siteSettings"][0] {
    _id,
    siteTitle,
    siteDescription,
    "logo": logo.asset->url,
    contactEmail,
    contactPhone,
    address,
    socialLinks[] {
      platform,
      url
    }
  }
`;

export const AUTHOR_QUERY = `
  *[_type == "author"][0] {
    _id,
    name,
    bio,
    "image": image.asset->url,
    specialization,
    yearsOfExperience,
    achievements[] {
      title,
      description,
      year
    },
    awards[] {
      title,
      year
    },
    publications[] {
      title,
      url,
      year
    }
  }
`;
