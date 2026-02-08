// import { defineType, defineField } from "sanity";

// /* =========================
//    CATEGORY SCHEMA
// ========================= */
// export const category = defineType({
//   name: "category",
//   title: "Category",
//   type: "document",
//   fields: [
//     defineField({
//       name: "title",
//       title: "Title",
//       type: "string",
//       validation: (Rule) => Rule.required(),
//     }),
//     defineField({
//       name: "slug",
//       title: "Slug",
//       type: "slug",
//       options: {
//         source: "title",
//         maxLength: 96,
//       },
//       validation: (Rule) => Rule.required(),
//     }),
//     defineField({
//       name: "description",
//       title: "Description",
//       type: "text",
//       rows: 4,
//     }),
//     defineField({
//       name: "image",
//       title: "Category Image",
//       type: "image",
//       options: { hotspot: true },
//     }),
//     defineField({
//       name: "type",
//       title: "Type",
//       type: "string",
//       options: {
//         list: [
//           { title: "Gallery", value: "gallery" },
//           { title: "Videos", value: "videos" },
//         ],
//       },
//       validation: (Rule) => Rule.required(),
//     }),
//     defineField({
//       name: "icon",
//       title: "Icon Name",
//       type: "string",
//       description: "Lucide icon name (Bird, Camera, Play, etc.)",
//     }),
//   ],
//   preview: {
//     select: {
//       title: "title",
//       media: "image",
//       type: "type",
//     },
//     prepare({ title, media, type }) {
//       return {
//         title,
//         media,
//         subtitle: type,
//       };
//     },
//   },
// });

// /* =========================
//    PHOTO SCHEMA
// ========================= */
// export const photo = defineType({
//   name: "photo",
//   title: "Photo",
//   type: "document",
//   fields: [
//     defineField({
//       name: "title",
//       title: "Title",
//       type: "string",
//       validation: (Rule) => Rule.required(),
//     }),
//     defineField({
//       name: "slug",
//       title: "Slug",
//       type: "slug",
//       options: {
//         source: "title",
//         maxLength: 96,
//       },
//       validation: (Rule) => Rule.required(),
//     }),
//     defineField({
//       name: "image",
//       title: "Image",
//       type: "image",
//       options: { hotspot: true },
//       validation: (Rule) => Rule.required(),
//     }),
//     defineField({
//       name: "description",
//       title: "Story / Description",
//       type: "text",
//       rows: 4,
//     }),
//     defineField({
//       name: "category",
//       title: "Category",
//       type: "reference",
//       to: [{ type: "category" }],
//       validation: (Rule) => Rule.required(),
//     }),
//     defineField({
//       name: "location",
//       title: "Location",
//       type: "string",
//     }),
//     defineField({
//       name: "date",
//       title: "Capture Date",
//       type: "datetime",
//     }),
//     defineField({
//       name: "featured",
//       title: "Featured on Homepage",
//       type: "boolean",
//       initialValue: false,
//     }),
//     defineField({
//       name: "tags",
//       title: "Tags",
//       type: "array",
//       of: [{ type: "string" }],
//       options: { layout: "tags" },
//     }),
//   ],
//   preview: {
//     select: {
//       title: "title",
//       media: "image",
//       category: "category.title",
//     },
//     prepare({ title, media, category }) {
//       return {
//         title,
//         media,
//         subtitle: category,
//       };
//     },
//   },
// });

// /* =========================
//    EXPORT ALL SCHEMAS
// ========================= */
// const schemaTypes = [category, photo];

// export default schemaTypes;
