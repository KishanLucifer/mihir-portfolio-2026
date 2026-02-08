"use client";

import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { useState, useEffect } from "react";
import { fetchFromSanity, CATEGORIES_QUERY } from "../lib/sanityClient";
import Link from "next/link";
import { Category } from "../typings";

const Gallery = () => {
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchCategories = async () => {
      try {
        setLoading(true);
        // const data = await fetchFromSanity(CATEGORIES_QUERY);
        const data = await fetchFromSanity<Category[]>(CATEGORIES_QUERY);
        setCategories(data.length > 0 ? data : getDefaultCategories());
      } catch (error) {
        console.error("Error fetching categories:", error);
        setCategories(getDefaultCategories());
      } finally {
        setLoading(false);
      }
    };

    fetchCategories();
  }, []);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: "easeInOut" as const },
    },
  };

  if (loading) {
    return (
      <div className="w-full h-screen flex items-center justify-center bg-background">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto mb-4"></div>
          <p className="text-foreground/70">Loading galleries...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="w-full pt-20">
      {/* Header */}
      <section
        id="gallery"
        className="py-16 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-primary/10 to-background">
        <div className="max-w-7xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}>
            <h1 className="text-5xl sm:text-6xl font-bold text-foreground mb-4">
              Gallery Collections
            </h1>
            <p className="text-lg text-foreground/70 max-w-2xl mx-auto">
              Explore our carefully curated collections of wildlife photography
              from around the world.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Gallery Grid */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-background">
        <div className="max-w-7xl mx-auto">
          {categories.length === 0 ? (
            <div className="text-center py-16">
              <p className="text-foreground/70">No categories found.</p>
            </div>
          ) : (
            <motion.div
              variants={containerVariants}
              initial="hidden"
              animate="visible"
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {categories.map((category) => (
                <motion.div
                  key={category._id}
                  variants={itemVariants}
                  whileHover={{ y: -8 }}>
                  <Link
                    href={`/${category.slug.current}`}
                    className="group block h-full">
                    <div className="relative h-72 rounded-lg overflow-hidden bg-muted mb-4">
                      <motion.img
                        src={category.image}
                        alt={category.title}
                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent flex items-end p-6 group-hover:from-black/90 transition-colors">
                        <div className="text-white">
                          <h3 className="text-2xl font-bold">
                            {category.title}
                          </h3>
                        </div>
                      </div>
                    </div>
                    <div>
                      <p className="text-foreground/70 mb-3">
                        {category.description || ""}
                      </p>
                      <div className="flex items-center justify-between">
                        <span className="text-sm font-medium text-foreground/60">
                          View collection
                        </span>
                        <motion.div
                          whileHover={{ x: 4 }}
                          className="text-secondary">
                          <ArrowRight className="w-5 h-5" />
                        </motion.div>
                      </div>
                    </div>
                  </Link>
                </motion.div>
              ))}
            </motion.div>
          )}
        </div>
      </section>
    </div>
  );
};

const getDefaultCategories = (): Category[] => [
  {
    _id: "1",
    title: "Birds",
    slug: { current: "birds" },
    description: "Colorful and majestic birds in their natural habitat",
    image:
      "https://images.unsplash.com/photo-1444464666175-1629904e8038?w=600&h=400&fit=crop",
  },
  {
    _id: "2",
    title: "Wild Animals",
    slug: { current: "wild-animals" },
    description: "Powerful predators and iconic wildlife species",
    image:
      "https://images.unsplash.com/photo-1516426122078-c23e76319801?w=600&h=400&fit=crop",
  },
  {
    _id: "3",
    title: "Reptiles",
    slug: { current: "reptiles" },
    description: "Fascinating reptiles and amphibians of the world",
    image:
      "https://images.unsplash.com/photo-1446860501912-481b1a4df30f?w=600&h=400&fit=crop",
  },
];

export default Gallery;
