import { StructureResolver } from "sanity/structure";
import {
  ImageIcon,
  VideoIcon,
  TagIcon,
  UserIcon,
  SettingsIcon,
  Image,
} from "lucide-react";

export const structure: StructureResolver = (S) =>
  S.list()
    .title("Content")
    .items([
      /* =======================
         Site Settings (Singleton)
         ======================= */
      S.listItem()
        .title("Site Settings")
        .icon(SettingsIcon)
        .child(
          S.editor()
            .id("siteSettings")
            .schemaType("siteSettings")
            .documentId("siteSettings")
        ),

      S.divider(),

      /* =======================
         Media Content
         ======================= */
      S.listItem()
        .title("Photos")
        .icon(ImageIcon)
        .child(
          S.documentList()
            .title("Photos")
            .filter('_type == "photo"')
            .schemaType("photo")
            .defaultOrdering([{ field: "featured", direction: "desc" }])
        ),

      S.listItem()
        .title("Videos")
        .icon(VideoIcon)
        .child(
          S.documentList()
            .title("Videos")
            .filter('_type == "video"')
            .schemaType("video")
            .defaultOrdering([{ field: "featured", direction: "desc" }])
        ),

      S.divider(),

      /* =======================
         Covers / Hero / Banners
         ======================= */
      S.listItem()
        .title("Cover Images")
        .icon(Image)
        .child(
          S.documentList()
            .title("Cover Images")
            .filter('_type == "coverImage"')
            .schemaType("coverImage")
            .defaultOrdering([{ field: "priority", direction: "asc" }])
        ),

      S.divider(),

      /* =======================
         Taxonomy
         ======================= */
      S.listItem()
        .title("Categories")
        .icon(TagIcon)
        .child(
          S.documentList()
            .title("Categories")
            .filter('_type == "category"')
            .schemaType("category")
        ),

      S.divider(),

      /* =======================
         People
         ======================= */
      S.listItem()
        .title("Photographer / Author")
        .icon(UserIcon)
        .child(
          S.documentList()
            .title("Authors")
            .filter('_type == "author"')
            .schemaType("author")
        ),
    ]);
