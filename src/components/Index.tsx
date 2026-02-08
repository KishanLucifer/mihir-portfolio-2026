// "use client";

// import { motion } from "framer-motion";
// import Link from "next/link";
// import { ChevronDown, Mail, Phone, MapPin, ArrowRight } from "lucide-react";
// import { useState, useEffect, useRef } from "react";
// import {
//   fetchFromSanity,
//   COVER_IMAGES_QUERY,
//   CATEGORIES_QUERY,
//   VIDEOS_QUERY,
//   SITE_SETTINGS_QUERY,
// } from "../lib/sanityClient";
// import Image from "next/image";

//

// const Index = () => {
//   const [heroSlides, setHeroSlides] = useState<HeroSlide[]>([]);
//   const [galleryCategories, setGalleryCategories] = useState<Category[]>([]);
//   const [videoCategories, setVideoCategories] = useState<Video[]>([]);
//   const [siteSettings, setSiteSettings] = useState<SiteSettings | null>(null);
//   const [heroCarouselIndex, setHeroCarouselIndex] = useState(0);
//   const [loading, setLoading] = useState(true);
//   const autoScrollTimer = useRef<NodeJS.Timeout>;
//   const autoScrollTimer = useRef<ReturnType<typeof setInterval> | null>(null);

//   useEffect(() => {
//     const fetchData = async () => {
//       try {
//         setLoading(true);

//         // Fetch hero slides (cover images)
//         const heroData = await fetchFromSanity(COVER_IMAGES_QUERY);
//         setHeroSlides(heroData.length > 0 ? heroData : getDefaultHeroSlides());

//         // Fetch gallery categories
//         const categories = await fetchFromSanity(CATEGORIES_QUERY);
//         setGalleryCategories(
//           categories.length > 0 ? categories : getDefaultCategories()
//         );

//         // Fetch videos
//         const videos = await fetchFromSanity(VIDEOS_QUERY);
//         setVideoCategories(videos.length > 0 ? videos : getDefaultVideos());

//         // Fetch site settings
//         const settings = await fetchFromSanity(SITE_SETTINGS_QUERY);
//         setSiteSettings(settings.length > 0 ? settings[0] : null);
//       } catch (error) {
//         console.error("Error fetching data from Sanity:", error);
//         // Use fallback data
//         setHeroSlides(getDefaultHeroSlides());
//         setGalleryCategories(getDefaultCategories());
//         setVideoCategories(getDefaultVideos());
//       } finally {
//         setLoading(false);
//       }
//     };

//     fetchData();
//   }, []);

//   useEffect(() => {
//     if (heroSlides.length === 0) return;

//     const startAutoScroll = () => {
//       autoScrollTimer.current = setInterval(() => {
//         setHeroCarouselIndex((prev) => (prev + 1) % heroSlides.length);
//       }, 5000);
//     };

//     startAutoScroll();

//     return () => {
//       if (autoScrollTimer.current) {
//         clearInterval(autoScrollTimer.current);
//       }
//     };
//   }, [heroSlides.length]);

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
//       <div className="w-full h-screen flex items-center justify-center bg-background">
//         <div className="text-center">
//           <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto mb-4"></div>
//           <p className="text-foreground/70">Loading...</p>
//         </div>
//       </div>
//     );
//   }

//   const currentSlide =
//     heroSlides[heroCarouselIndex] || getDefaultHeroSlides()[0];

//   return (
//     <div className="w-full">
//       {/* Hero Carousel Section - Clean Image Carousel */}
//       <section
//         id="hero"
//         className="relative w-full h-screen flex items-center justify-center overflow-hidden bg-black">
//         {/* Carousel Images with Fade & Scale Effects */}
//         <div className="absolute inset-0 w-full h-full">
//           {heroSlides.map((slide, index) => (
//             <motion.div
//               key={slide._id}
//               initial={{ opacity: 0, scale: 1 }}
//               animate={{
//                 opacity: heroCarouselIndex === index ? 1 : 0,
//                 scale: heroCarouselIndex === index ? 1.1 : 1,
//               }}
//               transition={{
//                 opacity: { duration: 1.5, ease: "easeInOut" },
//                 scale: { duration: 8, ease: "easeInOut" },
//               }}
//               className="absolute inset-0"
//               style={{
//                 backgroundImage: `url('${slide.image}')`,
//                 backgroundSize: "cover",
//                 backgroundPosition: "center",
//               }}>
//               {/* Elegant gradient overlay */}
//               <motion.div
//                 animate={{
//                   opacity: heroCarouselIndex === index ? 1 : 0,
//                 }}
//                 transition={{ duration: 1.5 }}
//                 className="absolute inset-0 bg-gradient-to-b from-black/20 via-black/40 to-black/70"
//               />
//             </motion.div>
//           ))}
//         </div>

//         {/* Content - Centered */}
//         <motion.div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
//           <motion.div
//             key={`badge-${heroCarouselIndex}`}
//             initial={{ opacity: 0, y: 20 }}
//             animate={{ opacity: 1, y: 0 }}
//             exit={{ opacity: 0, y: -20 }}
//             transition={{ duration: 0.8, ease: "easeOut" }}
//             className="mb-6">
//             <span className="inline-block px-4 py-2 bg-secondary/40 text-secondary rounded-full text-sm font-medium backdrop-blur-md border border-secondary/60">
//               Professional Wildlife Photography
//             </span>
//           </motion.div>

//           <motion.h1
//             key={`title-${heroCarouselIndex}`}
//             initial={{ opacity: 0, y: 30 }}
//             animate={{ opacity: 1, y: 0 }}
//             exit={{ opacity: 0, y: -30 }}
//             transition={{ duration: 1, ease: "easeOut" }}
//             className="text-5xl sm:text-6xl lg:text-7xl font-bold text-white mb-6 leading-tight drop-shadow-2xl">
//             {currentSlide.displayText?.mainTitle || currentSlide.title}
//           </motion.h1>

//           <motion.p
//             key={`subtitle-${heroCarouselIndex}`}
//             initial={{ opacity: 0, y: 30 }}
//             animate={{ opacity: 1, y: 0 }}
//             exit={{ opacity: 0, y: -30 }}
//             transition={{ duration: 1, delay: 0.1, ease: "easeOut" }}
//             className="text-lg sm:text-xl text-white/95 mb-10 max-w-2xl mx-auto drop-shadow-xl">
//             {currentSlide.displayText?.subtitle ||
//               "Experience the raw beauty of nature"}
//           </motion.p>

//           <motion.div
//             initial={{ opacity: 0, y: 30 }}
//             animate={{ opacity: 1, y: 0 }}
//             exit={{ opacity: 0, y: -30 }}
//             transition={{ duration: 1, delay: 0.2, ease: "easeOut" }}
//             className="flex flex-col sm:flex-row gap-4 justify-center">
//             <motion.a
//               href="#gallery"
//               whileHover={{ scale: 1.08, y: -4 }}
//               whileTap={{ scale: 0.95 }}
//               className="inline-block px-8 py-4 bg-secondary text-secondary-foreground font-semibold rounded-lg hover:bg-secondary/90 transition-all shadow-lg hover:shadow-xl flex items-center justify-center gap-2">
//               Explore Gallery
//               <ArrowRight className="w-5 h-5" />
//             </motion.a>
//             <motion.a
//               href="#contact"
//               whileHover={{ scale: 1.08, y: -4 }}
//               whileTap={{ scale: 0.95 }}
//               className="inline-block px-8 py-4 bg-white/25 text-white font-semibold rounded-lg hover:bg-white/35 transition-all backdrop-blur-md border border-white/30 shadow-lg">
//               Get in Touch
//             </motion.a>
//           </motion.div>
//         </motion.div>

//         {/* Subtle scroll hint at bottom */}
//         <motion.div
//           animate={{ y: [0, 12, 0] }}
//           transition={{ repeat: Infinity, duration: 3, ease: "easeInOut" }}
//           className="absolute bottom-8 left-1/2 transform -translate-x-1/2 z-20 opacity-60 hover:opacity-100 transition-opacity">
//           <ChevronDown className="w-6 h-6 text-white" />
//         </motion.div>
//       </section>

//       {/* Gallery Preview Section */}
//       <section
//         id="gallery"
//         className="py-20 px-4 sm:px-6 lg:px-8 bg-background">
//         <div className="max-w-7xl mx-auto">
//           <motion.div
//             initial={{ opacity: 0, y: 30 }}
//             whileInView={{ opacity: 1, y: 0 }}
//             viewport={{ once: true }}
//             transition={{ duration: 0.6 }}
//             className="text-center mb-16">
//             <h2 className="text-4xl sm:text-5xl font-bold text-foreground mb-4">
//               Featured Collections
//             </h2>
//             <p className="text-lg text-foreground/70 max-w-2xl mx-auto">
//               Explore curated collections of wildlife photography across
//               different species and habitats.
//             </p>
//           </motion.div>

//           <motion.div
//             variants={containerVariants}
//             initial="hidden"
//             whileInView="visible"
//             viewport={{ once: true }}
//             className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
//             {galleryCategories.slice(0, 4).map((category) => (
//               <motion.div
//                 key={category._id}
//                 variants={itemVariants}
//                 whileHover={{ y: -8 }}
//                 className="group cursor-pointer">
//                 <Link
//                   href={`/gallery/${category.slug.current}`}
//                   className="block">
//                   <div className="relative h-64 rounded-lg overflow-hidden bg-muted">
//                     <motion.img
//                       src={category.image}
//                       alt={category.title}
//                       className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
//                     />
//                     <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent flex items-end p-6 group-hover:from-black/80 transition-colors">
//                       <div className="text-white">
//                         <h3 className="text-2xl font-bold mb-1">
//                           {category.title}
//                         </h3>
//                       </div>
//                     </div>
//                   </div>
//                 </Link>
//               </motion.div>
//             ))}
//           </motion.div>

//           <motion.div
//             initial={{ opacity: 0 }}
//             whileInView={{ opacity: 1 }}
//             viewport={{ once: true }}
//             transition={{ delay: 0.4 }}
//             className="text-center mt-12">
//             <Link
//               href="/gallery"
//               className="inline-block px-8 py-3 bg-primary text-primary-foreground font-semibold rounded-lg hover:bg-primary/90 transition-colors">
//               View Full Gallery
//             </Link>
//           </motion.div>
//         </div>
//       </section>

//       {/* Videos Section */}
//       <section id="videos" className="py-20 px-4 sm:px-6 lg:px-8 bg-muted/30">
//         <div className="max-w-7xl mx-auto">
//           <motion.div
//             initial={{ opacity: 0, y: 30 }}
//             whileInView={{ opacity: 1, y: 0 }}
//             viewport={{ once: true }}
//             transition={{ duration: 0.6 }}
//             className="text-center mb-16">
//             <h2 className="text-4xl sm:text-5xl font-bold text-foreground mb-4">
//               Video Stories
//             </h2>
//             <p className="text-lg text-foreground/70 max-w-2xl mx-auto">
//               Immerse yourself in cinematic wildlife experiences with our latest
//               video documentaries.
//             </p>
//           </motion.div>

//           <motion.div
//             variants={containerVariants}
//             initial="hidden"
//             whileInView="visible"
//             viewport={{ once: true }}
//             className="grid grid-cols-1 md:grid-cols-3 gap-8">
//             {videoCategories.slice(0, 3).map((video) => (
//               <motion.div
//                 key={video._id}
//                 variants={itemVariants}
//                 whileHover={{ y: -8 }}
//                 className="group cursor-pointer">
//                 <div className="relative h-56 rounded-lg overflow-hidden bg-muted">
//                   {video.thumbnailUrl && (
//                     <motion.img
//                       src={video.thumbnailUrl}
//                       alt={video.title}
//                       className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
//                     />
//                   )}
//                   <div className="absolute inset-0 bg-black/40 group-hover:bg-black/60 transition-colors flex items-center justify-center">
//                     <motion.div
//                       whileHover={{ scale: 1.1 }}
//                       className="w-16 h-16 rounded-full bg-secondary/90 flex items-center justify-center cursor-pointer">
//                       <svg
//                         className="w-8 h-8 text-secondary-foreground ml-1"
//                         fill="currentColor"
//                         viewBox="0 0 24 24">
//                         <path d="M5 3v18l15-9z" />
//                       </svg>
//                     </motion.div>
//                   </div>
//                 </div>
//                 <h3 className="text-xl font-bold text-foreground mt-4 group-hover:text-secondary transition-colors">
//                   {video.title}
//                 </h3>
//               </motion.div>
//             ))}
//           </motion.div>

//           <motion.div
//             initial={{ opacity: 0 }}
//             whileInView={{ opacity: 1 }}
//             viewport={{ once: true }}
//             transition={{ delay: 0.4 }}
//             className="text-center mt-12">
//             <Link
//               href="/videos"
//               className="inline-block px-8 py-3 bg-primary text-primary-foreground font-semibold rounded-lg hover:bg-primary/90 transition-colors">
//               Watch All Videos
//             </Link>
//           </motion.div>
//         </div>
//       </section>

//       {/* About Preview Section */}
//       <section id="about" className="py-20 px-4 sm:px-6 lg:px-8 bg-background">
//         <div className="max-w-6xl mx-auto">
//           <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
//             <motion.div
//               initial={{ opacity: 0, x: -30 }}
//               whileInView={{ opacity: 1, x: 0 }}
//               viewport={{ once: true }}
//               transition={{ duration: 0.6 }}>
//               <div className="relative h-96 rounded-lg overflow-hidden">
//                 <Image
//                   src="https://images.unsplash.com/photo-1500462918059-b1a0cb97abda?w=600&h=600&fit=crop"
//                   alt="Wildlife Photographer"
//                   className="w-full h-full object-cover"
//                 />
//               </div>
//             </motion.div>

//             <motion.div
//               initial={{ opacity: 0, x: 30 }}
//               whileInView={{ opacity: 1, x: 0 }}
//               viewport={{ once: true }}
//               transition={{ duration: 0.6 }}>
//               <span className="inline-block px-4 py-2 bg-secondary/20 text-secondary rounded-full text-sm font-medium mb-4">
//                 About the Photographer
//               </span>
//               <h2 className="text-4xl font-bold text-foreground mb-4">
//                 Documenting Nature`s Majesty
//               </h2>
//               <p className="text-foreground/70 mb-4 leading-relaxed">
//                 With over 20 years of experience capturing wildlife in their
//                 natural habitats, I`ve dedicated my career to showcasing the raw
//                 beauty and complexity of nature. From the savannas of Africa to
//                 the rainforests of South America, each photograph tells a unique
//                 story.
//               </p>
//               <p className="text-foreground/70 mb-6 leading-relaxed">
//                 My work has been featured in National Geographic, Smithsonian
//                 Magazine, and various international exhibitions, earning
//                 multiple awards for conservation-focused photography.
//               </p>

//               <div className="grid grid-cols-3 gap-4 mb-8">
//                 <div className="bg-muted p-4 rounded-lg">
//                   <p className="text-3xl font-bold text-primary">500+</p>
//                   <p className="text-sm text-foreground/70">Published Works</p>
//                 </div>
//                 <div className="bg-muted p-4 rounded-lg">
//                   <p className="text-3xl font-bold text-primary">15+</p>
//                   <p className="text-sm text-foreground/70">Awards</p>
//                 </div>
//                 <div className="bg-muted p-4 rounded-lg">
//                   <p className="text-3xl font-bold text-primary">30+</p>
//                   <p className="text-sm text-foreground/70">Countries</p>
//                 </div>
//               </div>

//               <Link
//                 href="/about"
//                 className="inline-block px-6 py-3 bg-primary text-primary-foreground font-semibold rounded-lg hover:bg-primary/90 transition-colors">
//                 Learn More About Me
//               </Link>
//             </motion.div>
//           </div>
//         </div>
//       </section>

//       {/* Contact Preview Section */}
//       <section id="contact" className="py-20 px-4 sm:px-6 lg:px-8 bg-muted/30">
//         <div className="max-w-4xl mx-auto">
//           <motion.div
//             initial={{ opacity: 0, y: 30 }}
//             whileInView={{ opacity: 1, y: 0 }}
//             viewport={{ once: true }}
//             transition={{ duration: 0.6 }}
//             className="text-center mb-16">
//             <h2 className="text-4xl sm:text-5xl font-bold text-foreground mb-4">
//               Get in Touch
//             </h2>
//             <p className="text-lg text-foreground/70">
//               Interested in commissions, exhibitions, or collaborations? Let`s
//               talk!
//             </p>
//           </motion.div>

//           <motion.div
//             initial={{ opacity: 0, y: 20 }}
//             whileInView={{ opacity: 1, y: 0 }}
//             viewport={{ once: true }}
//             transition={{ duration: 0.6, delay: 0.2 }}
//             className="grid grid-cols-1 md:grid-cols-3 gap-6">
//             <div className="bg-white dark:bg-card rounded-lg p-6 text-center">
//               <Mail className="w-8 h-8 text-secondary mx-auto mb-3" />
//               <h3 className="font-semibold text-foreground mb-2">Email</h3>
//               <p className="text-foreground/70 text-sm">
//                 {siteSettings?.contactEmail || "contact@wildlife.com"}
//               </p>
//             </div>
//             <div className="bg-white dark:bg-card rounded-lg p-6 text-center">
//               <Phone className="w-8 h-8 text-secondary mx-auto mb-3" />
//               <h3 className="font-semibold text-foreground mb-2">Phone</h3>
//               <p className="text-foreground/70 text-sm">
//                 {siteSettings?.contactPhone || "+1 (555) 123-4567"}
//               </p>
//             </div>
//             <div className="bg-white dark:bg-card rounded-lg p-6 text-center">
//               <MapPin className="w-8 h-8 text-secondary mx-auto mb-3" />
//               <h3 className="font-semibold text-foreground mb-2">Location</h3>
//               <p className="text-foreground/70 text-sm">
//                 {siteSettings?.address || "Kenya, East Africa"}
//               </p>
//             </div>
//           </motion.div>

//           <motion.div
//             initial={{ opacity: 0 }}
//             whileInView={{ opacity: 1 }}
//             viewport={{ once: true }}
//             transition={{ delay: 0.4 }}
//             className="text-center mt-12">
//             <Link
//               href="/contact"
//               className="inline-block px-8 py-3 bg-primary text-primary-foreground font-semibold rounded-lg hover:bg-primary/90 transition-colors">
//               Contact Page
//             </Link>
//           </motion.div>
//         </div>
//       </section>
//     </div>
//   );
// };

// // Fallback data functions
// const getDefaultHeroSlides = (): HeroSlide[] => [
//   {

//     _id: "1",
//     title: "Capture the Wild",
//     image:
//       "https://images.unsplash.com/photo-1517650612202-083d8b5831c2?w=1600&fit=crop",
//     displayText: {
//       mainTitle: "Capture the Wild",
//       subtitle: "Experience the raw beauty of nature",
//     },
//   },
//   {
//     _id: "2",
//     title: "Nature's Majesty",
//     image:
//       "https://images.unsplash.com/photo-1500462918059-b1a0cb97abda?w=1600&fit=crop",
//     displayText: {
//       mainTitle: "Nature's Majesty",
//       subtitle: "Moments frozen in time",
//     },
//   },
//   {
//     _id: "3",
//     title: "Wild Stories",
//     image:
//       "https://images.unsplash.com/photo-1441949463460-4d4dfdff40b5?w=1600&fit=crop",
//     displayText: {
//       mainTitle: "Wild Stories",
//       subtitle: "Tales from around the globe",
//     },
//   },
// ];

// const getDefaultCategories = (): Category[] => [
//   {
//     _id: "1",
//     title: "Birds",
//     slug: { current: "birds" },
//     image:
//       "https://images.unsplash.com/photo-1444464666175-1629904e8038?w=600&h=400&fit=crop",
//   },
//   {
//     _id: "2",
//     title: "Wild Animals",
//     slug: { current: "wild-animals" },
//     image:
//       "https://images.unsplash.com/photo-1516426122078-c23e76319801?w=600&h=400&fit=crop",
//   },
//   {
//     _id: "3",
//     title: "Reptiles",
//     slug: { current: "reptiles" },
//     image:
//       "https://images.unsplash.com/photo-1446860501912-481b1a4df30f?w=600&h=400&fit=crop",
//   },
// ];

// const getDefaultVideos = (): Video[] => [
//   {
//     _id: "1",
//     title: "Safari Adventures",
//     thumbnailUrl:
//       "https://images.unsplash.com/photo-1503046891726-36bde2e63d7d?w=600&h=400&fit=crop",
//   },
//   {
//     _id: "2",
//     title: "Predators in Action",
//     thumbnailUrl:
//       "https://images.unsplash.com/photo-1431278997846-ec2b6e7bdf67?w=600&h=400&fit=crop",
//   },
// ];

// export default Index;
