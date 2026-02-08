"use client";

import { useEffect, useRef, useState } from "react";
import { HeroSlide } from "../typings";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, ChevronDown } from "lucide-react";
import { COVER_IMAGES_QUERY, fetchFromSanity } from "../lib/sanityClient";

const getDefaultHeroSlides = (): HeroSlide[] => [
  {
    _id: "1",
    title: "Capture the Wild",
    image:
      "https://images.unsplash.com/photo-1517650612202-083d8b5831c2?w=1600&fit=crop",
    displayText: {
      mainTitle: "Capture the Wild",
      subtitle: "Experience the raw beauty of nature",
    },
  },
  {
    _id: "2",
    title: "Nature's Majesty",
    image:
      "https://images.unsplash.com/photo-1500462918059-b1a0cb97abda?w=1600&fit=crop",
    displayText: {
      mainTitle: "Nature's Majesty",
      subtitle: "Moments frozen in time",
    },
  },
  {
    _id: "3",
    title: "Wild Stories",
    image:
      "https://images.unsplash.com/photo-1441949463460-4d4dfdff40b5?w=1600&fit=crop",
    displayText: {
      mainTitle: "Wild Stories",
      subtitle: "Tales from around the globe",
    },
  },
];

export default function Hero() {
  const [heroSlides, setHeroSlides] = useState<HeroSlide[]>([]);
  const [heroCarouselIndex, setHeroCarouselIndex] = useState(0);
  const [loading, setLoading] = useState(true);
  const autoScrollTimer = useRef<ReturnType<typeof setInterval> | null>(null);

  const currentSlide =
    heroSlides[heroCarouselIndex] || getDefaultHeroSlides()[0];

  useEffect(() => {
    if (heroSlides.length === 0) return;

    const startAutoScroll = () => {
      autoScrollTimer.current = setInterval(() => {
        setHeroCarouselIndex((prev) => (prev + 1) % heroSlides.length);
      }, 5000);
    };

    startAutoScroll();

    return () => {
      if (autoScrollTimer.current) {
        clearInterval(autoScrollTimer.current);
      }
    };
  }, [heroSlides.length]);

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);

        // Fetch hero slides (cover images)
        const heroData = await fetchFromSanity(COVER_IMAGES_QUERY);
        setHeroSlides(heroData.length > 0 ? heroData : getDefaultHeroSlides());
      } catch (error) {
        console.error("Error fetching data from Sanity:", error);
        // Use fallback data
        setHeroSlides(getDefaultHeroSlides());
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  if (loading) {
    return (
      <div className="w-full h-screen flex items-center justify-center bg-background">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto mb-4"></div>
          <p className="text-foreground/70">Loading...</p>
        </div>
      </div>
    );
  }

  return (
    <section
      id="hero"
      className="relative w-full h-screen flex items-center justify-center overflow-hidden bg-black">
      {/* Carousel Images with Fade & Scale Effects */}
      <div className="absolute inset-0 w-full h-full">
        {heroSlides.map((slide, index) => (
          <motion.div
            key={slide._id}
            initial={{ opacity: 0, scale: 1 }}
            animate={{
              opacity: heroCarouselIndex === index ? 1 : 0,
              scale: heroCarouselIndex === index ? 1.1 : 1,
            }}
            transition={{
              opacity: { duration: 1.5, ease: "easeInOut" },
              scale: { duration: 8, ease: "easeInOut" },
            }}
            className="absolute inset-0"
            style={{
              backgroundImage: `url('${slide.image}')`,
              backgroundSize: "cover",
              backgroundPosition: "center",
            }}>
            {/* Elegant gradient overlay */}
            <motion.div
              animate={{
                opacity: heroCarouselIndex === index ? 1 : 0,
              }}
              transition={{ duration: 1.5 }}
              className="absolute inset-0 bg-gradient-to-b from-black/20 via-black/40 to-black/70"
            />
          </motion.div>
        ))}
      </div>

      {/* Content - Centered */}
      <motion.div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <motion.div
          key={`badge-${heroCarouselIndex}`}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -20 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="mb-6">
          <span className="inline-block px-4 py-2 bg-secondary/40 text-secondary rounded-full text-sm font-medium backdrop-blur-md border border-secondary/60">
            Professional Wildlife Photography
          </span>
        </motion.div>

        <motion.h1
          key={`title-${heroCarouselIndex}`}
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -30 }}
          transition={{ duration: 1, ease: "easeOut" }}
          className="text-5xl sm:text-6xl lg:text-7xl font-bold text-white mb-6 leading-tight drop-shadow-2xl">
          {currentSlide.displayText?.mainTitle || currentSlide.title}
        </motion.h1>

        <motion.p
          key={`subtitle-${heroCarouselIndex}`}
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -30 }}
          transition={{ duration: 1, delay: 0.1, ease: "easeOut" }}
          className="text-lg sm:text-xl text-white/95 mb-10 max-w-2xl mx-auto drop-shadow-xl">
          {currentSlide.displayText?.subtitle ||
            "Experience the raw beauty of nature"}
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -30 }}
          transition={{ duration: 1, delay: 0.2, ease: "easeOut" }}
          className="flex flex-col sm:flex-row gap-4 justify-center">
          <motion.a
            href="#gallery"
            whileHover={{ scale: 1.08, y: -4 }}
            whileTap={{ scale: 0.95 }}
            className="flex px-8 py-4 bg-secondary text-secondary-foreground font-semibold rounded-lg hover:bg-secondary/90 transition-all shadow-lg hover:shadow-xl items-center justify-center gap-2">
            Explore Gallery
            <ArrowRight className="w-5 h-5" />
          </motion.a>
          <motion.a
            href="#contact"
            whileHover={{ scale: 1.08, y: -4 }}
            whileTap={{ scale: 0.95 }}
            className="inline-block px-8 py-4 bg-white/25 text-white font-semibold rounded-lg hover:bg-white/35 transition-all backdrop-blur-md border border-white/30 shadow-lg">
            Get in Touch
          </motion.a>
        </motion.div>
      </motion.div>

      {/* Subtle scroll hint at bottom */}
      <motion.div
        animate={{ y: [0, 12, 0] }}
        transition={{ repeat: Infinity, duration: 3, ease: "easeInOut" }}
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2 z-20 opacity-60 hover:opacity-100 transition-opacity">
        <ChevronDown className="w-6 h-6 text-white" />
      </motion.div>
    </section>
  );
}
