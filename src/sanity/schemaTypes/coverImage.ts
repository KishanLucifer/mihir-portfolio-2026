import { defineField, defineType } from "sanity";

export default defineType({
  name: "coverImage",
  title: "Cover Image",
  type: "document",
  fields: [
    defineField({
      name: "title",
      title: "Title",
      type: "string",
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "slug",
      title: "Slug",
      type: "slug",
      options: {
        source: "title",
        maxLength: 96,
      },
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "image",
      title: "Cover Image",
      type: "image",
      options: {
        hotspot: true,
      },
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "altText",
      title: "Alt Text",
      type: "string",
      description: "Descriptive alt text for accessibility",
    }),
    defineField({
      name: "description",
      title: "Description",
      type: "text",
      rows: 3,
    }),
    defineField({
      name: "coverType",
      title: "Cover Type",
      type: "string",
      options: {
        list: [
          { title: "Hero Carousel", value: "hero" },
          { title: "Section Banner", value: "banner" },
          { title: "Gallery Hero", value: "galleryHero" },
          { title: "Video Thumbnail", value: "videoThumbnail" },
          { title: "Featured Image", value: "featured" },
          { title: "Generic Cover", value: "generic" },
        ],
      },
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "section",
      title: "Section/Category",
      type: "string",
      description:
        'Which section this cover is for (e.g., "Gallery", "Videos", "About")',
    }),
    defineField({
      name: "displayText",
      title: "Display Text Settings",
      type: "object",
      fields: [
        defineField({
          name: "mainTitle",
          title: "Main Title",
          type: "string",
          description: "Large heading text to display on the cover",
        }),
        defineField({
          name: "subtitle",
          title: "Subtitle",
          type: "string",
          description: "Secondary text or tagline",
        }),
        defineField({
          name: "ctaText",
          title: "CTA Button Text",
          type: "string",
          description: 'Call-to-action button text (e.g., "Explore Gallery")',
        }),
        defineField({
          name: "ctaLink",
          title: "CTA Link",
          type: "string",
          description: 'Where the CTA button links to (e.g., "#gallery")',
        }),
      ],
    }),
    defineField({
      name: "overlayStyle",
      title: "Overlay Style",
      type: "object",
      fields: [
        defineField({
          name: "overlayColor",
          title: "Overlay Color",
          type: "string",
          options: {
            list: [
              { title: "Black", value: "black" },
              { title: "Dark Gray", value: "darkGray" },
              { title: "Light Gray", value: "lightGray" },
              { title: "None", value: "none" },
            ],
          },
          initialValue: "black",
        }),
        defineField({
          name: "overlayOpacity",
          title: "Overlay Opacity (0-100)",
          type: "number",
          validation: (Rule) => Rule.min(0).max(100),
          initialValue: 40,
        }),
      ],
    }),
    defineField({
      name: "animationSettings",
      title: "Animation Settings",
      type: "object",
      fields: [
        defineField({
          name: "enableKenBurns",
          title: "Enable Ken Burns Effect (Zoom & Pan)",
          type: "boolean",
          initialValue: true,
        }),
        defineField({
          name: "enableFade",
          title: "Enable Fade Transition",
          type: "boolean",
          initialValue: true,
        }),
        defineField({
          name: "zoomScale",
          title: "Zoom Scale (1-2)",
          type: "number",
          initialValue: 1.1,
          validation: (Rule) => Rule.min(1).max(2),
        }),
        defineField({
          name: "animationDuration",
          title: "Animation Duration (seconds)",
          type: "number",
          initialValue: 8,
        }),
      ],
    }),
    defineField({
      name: "priority",
      title: "Display Priority",
      type: "number",
      description: "Lower numbers display first in carousel or lists",
      initialValue: 100,
    }),
    defineField({
      name: "active",
      title: "Active/Published",
      type: "boolean",
      initialValue: true,
      description: "Enable or disable this cover image",
    }),
    defineField({
      name: "publishedAt",
      title: "Published Date",
      type: "datetime",
    }),
    defineField({
      name: "tags",
      title: "Tags",
      type: "array",
      of: [{ type: "string" }],
      options: {
        layout: "tags",
      },
    }),
    defineField({
      name: "seo",
      title: "SEO Settings",
      type: "object",
      fields: [
        defineField({
          name: "metaDescription",
          title: "Meta Description",
          type: "string",
          validation: (Rule) => Rule.max(160),
        }),
        defineField({
          name: "keywords",
          title: "Keywords",
          type: "array",
          of: [{ type: "string" }],
        }),
      ],
    }),
  ],
  preview: {
    select: {
      title: "title",
      media: "image",
      coverType: "coverType",
      section: "section",
    },
    prepare(selection) {
      return {
        title: selection.title,
        media: selection.media,
        subtitle: `${selection.coverType} ${selection.section ? `- ${selection.section}` : ""}`,
      };
    },
  },
});
