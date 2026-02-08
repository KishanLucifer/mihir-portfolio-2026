// // "use client";

// import Link from "next/link";
// import { motion } from "framer-motion";
// import { ArrowLeft, MapPin } from "lucide-react";
// import { useState, useEffect } from "react";
// import { useParams } from "next/navigation";
// import { CategoryData } from "@/src/typings";
// import {
//   fetchFromSanity,
//   PHOTOS_BY_CATEGORY_QUERY,
// } from "../../../lib/sanityClient";

// const GalleryDetail = () => {
//   const params = useParams<{ category: string }>();
//   const rawCategory = params?.category;
//   const category =
//     typeof rawCategory === "string" ? rawCategory : rawCategory?.[0];

//   const [data, setData] = useState<CategoryData | null>(null);
//   const [loading, setLoading] = useState(true);

//   useEffect(() => {
//     const fetchPhotos = async () => {
//       try {
//         setLoading(true);
//         const slug = category?.toLowerCase().trim().replace(/\s+/g, "-");
//         const photos = await fetchFromSanity<CategoryData["photos"]>(
//           PHOTOS_BY_CATEGORY_QUERY(slug)
//         );

//         if (photos?.length) {
//           setData({
//             title: photos[0].category,
//             description: `Explore our collection of ${photos[0].category?.toLowerCase()} photography`,
//             photos,
//           });
//         } else {
//           setData(null);
//         }
//       } catch (err) {
//         console.error(err);
//         setData(null);
//       } finally {
//         setLoading(false);
//       }
//     };

//     fetchPhotos();
//   }, [category]);

//   const containerVariants = {
//     hidden: { opacity: 0 },
//     visible: {
//       opacity: 1,
//       transition: {
//         staggerChildren: 0.1,
//         delayChildren: 0.2,
//       },
//     },
//   };

//   const itemVariants = {
//     hidden: { opacity: 0, y: 20 },
//     visible: {
//       opacity: 1,
//       y: 0,
//       transition: { duration: 0.6, ease: "easeOut" as const },
//     },
//   };

//   if (loading) {
//     return (
//       <div className="w-full pt-20 h-screen flex items-center justify-center bg-background">
//         <div className="text-center">
//           <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto mb-4"></div>
//           <p className="text-foreground/70">Loading photos...</p>
//         </div>
//       </div>
//     );
//   }

//   if (!data || data.photos.length === 0) {
//     return (
//       <div className="w-full pt-20 min-h-screen flex items-center justify-center">
//         <div className="text-center">
//           <h2 className="text-2xl font-bold text-foreground mb-4">
//             Category not found
//           </h2>
//           <Link href="/gallery" className="text-secondary hover:underline">
//             Back to Gallery
//           </Link>
//         </div>
//       </div>
//     );
//   }

//   return (
//     <div className="w-full pt-20">
//       {/* Header */}
//       <section className="py-16 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-primary/10 to-background">
//         <div className="max-w-7xl mx-auto">
//           <motion.div
//             initial={{ opacity: 0, y: 30 }}
//             animate={{ opacity: 1, y: 0 }}
//             transition={{ duration: 0.6 }}>
//             <Link
//               href="/gallery"
//               className="inline-flex items-center gap-2 text-secondary hover:text-secondary/80 transition-colors mb-6">
//               <ArrowLeft className="w-5 h-5" />
//               Back to Gallery
//             </Link>
//             <h1 className="text-5xl sm:text-6xl font-bold text-foreground mb-4">
//               {data.title}
//             </h1>
//             <p className="text-lg text-foreground/70">{data.description}</p>
//           </motion.div>
//         </div>
//       </section>

//       {/* Photos Grid */}
//       <section className="py-20 px-4 sm:px-6 lg:px-8 bg-background">
//         <div className="max-w-7xl mx-auto">
//           <motion.div
//             variants={containerVariants}
//             initial="hidden"
//             animate="visible"
//             className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
//             {data.photos.map((photo) => (
//               <motion.div
//                 key={photo._id}
//                 variants={itemVariants}
//                 whileHover={{ y: -8 }}
//                 className="group cursor-pointer">
//                 <div className="relative h-80 rounded-lg overflow-hidden bg-muted mb-4">
//                   <motion.img
//                     src={photo.image}
//                     alt={photo.title}
//                     className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
//                   />
//                   <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-6">
//                     <div className="text-white">
//                       <p className="text-sm text-white/80 mb-2">
//                         {photo.story}
//                       </p>
//                       {photo.location && (
//                         <div className="flex items-center gap-2 text-white/70">
//                           <MapPin className="w-4 h-4" />
//                           <span className="text-xs">{photo.location}</span>
//                         </div>
//                       )}
//                     </div>
//                   </div>
//                 </div>
//                 <div>
//                   <h3 className="text-xl font-bold text-foreground mb-2">
//                     {photo.title}
//                   </h3>
//                   <p className="text-foreground/70 text-sm line-clamp-2">
//                     {photo.story || photo.description}
//                   </p>
//                   {photo.location && (
//                     <div className="flex items-center gap-2 text-foreground/60 text-xs mt-3">
//                       <MapPin className="w-4 h-4" />
//                       {photo.location}
//                     </div>
//                   )}
//                 </div>
//               </motion.div>
//             ))}
//           </motion.div>
//         </div>
//       </section>
//     </div>
//   );
// };

// export default GalleryDetail;

import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, MapPin } from "lucide-react";
import { PHOTOS_BY_CATEGORY_QUERY } from "../../lib/sanityClient";
import { fetchFromSanity } from "../../lib/sanityClient";
import { Photo } from "@/src/typings";
// import { CategoryData } from "@/src/typings";

interface PageProps {
  params: { slug: string };
}

export default async function GalleryDetailPage({ params }: PageProps) {
  if (!params?.slug) notFound();
  const slug = params.slug.toLowerCase().trim().replace(/\s+/g, "-");

  const photos = await fetchFromSanity<Photo[]>(PHOTOS_BY_CATEGORY_QUERY(slug));

  if (!photos.length) {
    notFound(); // ✅ App Router 404
  }

  return (
    <div className="w-full pt-20">
      {/* Header */}
      <section className="py-16 px-4 bg-gradient-to-b from-primary/10 to-background">
        <div className="max-w-7xl mx-auto">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-secondary mb-6">
            <ArrowLeft className="w-5 h-5" />
            Back to Home
          </Link>

          <h1 className="text-5xl font-bold mb-4">{photos[0].category}</h1>
          <p className="text-lg text-foreground/70">
            Explore our collection of {photos[0].category.toLowerCase()}{" "}
            photography
          </p>
        </div>
      </section>

      {/* Grid */}
      <section className="py-20 px-4">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {photos.map((photo) => (
            <div key={photo._id} className="group">
              <div className="relative h-80 rounded-lg overflow-hidden mb-4">
                <img
                  src={photo.image}
                  alt={photo.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition"
                />
                {photo.location && (
                  <div className="absolute bottom-4 left-4 flex items-center gap-2 text-white text-sm">
                    <MapPin className="w-4 h-4" />
                    {photo.location}
                  </div>
                )}
              </div>

              <h3 className="text-xl font-bold">{photo.title}</h3>
              <p className="text-sm text-foreground/70">
                {photo.story || photo.description}
              </p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
