"use client";

import { motion } from "framer-motion";
import { Play } from "lucide-react";
import { useState, useEffect } from "react";
import { fetchFromSanity, VIDEOS_QUERY } from "../lib/sanityClient";
import { Video } from "../typings";

const Videos = () => {
  const [videos, setVideos] = useState<Video[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchVideos = async () => {
      try {
        setLoading(true);

        if (!process.env.NEXT_PUBLIC_SANITY_PROJECT_ID) {
          console.warn(
            "Sanity project ID not configured. Using fallback data."
          );
          setVideos(getDefaultVideos());
          return;
        }

        const data = await fetchFromSanity(VIDEOS_QUERY);
        setVideos(data);
      } catch (error) {
        console.error("Error fetching videos:", error);
        setVideos(getDefaultVideos());
      } finally {
        setLoading(false);
      }
    };

    fetchVideos();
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
      transition: { duration: 0.6, ease: "easeOut" as const },
    },
  };

  if (loading) {
    return (
      <div className="w-full pt-20 h-screen flex items-center justify-center bg-background">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto mb-4"></div>
          <p className="text-foreground/70">Loading videos...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="w-full pt-20">
      {/* Header */}
      <section
        id="videos"
        className="py-16 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-primary/10 to-background">
        <div className="max-w-7xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}>
            <h1 className="text-5xl sm:text-6xl font-bold text-foreground mb-4">
              Video Documentaries
            </h1>
            <p className="text-lg text-foreground/70 max-w-2xl mx-auto">
              Immerse yourself in cinematic wildlife experiences and documentary
              storytelling.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Videos Grid */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-background">
        <div className="max-w-7xl mx-auto">
          {videos.length === 0 ? (
            <div className="text-center py-16">
              <p className="text-foreground/70">No videos available.</p>
            </div>
          ) : (
            <motion.div
              variants={containerVariants}
              initial="hidden"
              animate="visible"
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {videos.map((video) => (
                <motion.div
                  key={video._id}
                  variants={itemVariants}
                  whileHover={{ y: -8 }}
                  className="group cursor-pointer">
                  <div className="relative h-56 rounded-lg overflow-hidden bg-muted mb-4">
                    {video.thumbnailUrl && (
                      <motion.img
                        src={video.thumbnailUrl}
                        alt={video.title}
                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                      />
                    )}
                    <div className="absolute inset-0 bg-black/40 group-hover:bg-black/60 transition-colors flex items-center justify-center">
                      <motion.div
                        whileHover={{ scale: 1.1 }}
                        className="w-16 h-16 rounded-full bg-secondary/90 flex items-center justify-center cursor-pointer transition-colors hover:bg-secondary">
                        <Play className="w-8 h-8 text-secondary-foreground ml-1" />
                      </motion.div>
                    </div>
                  </div>
                  <div>
                    {video.category && (
                      <div className="flex items-center gap-2 mb-2">
                        <span className="inline-block px-3 py-1 bg-secondary/20 text-secondary rounded-full text-xs font-medium">
                          {video.category}
                        </span>
                      </div>
                    )}
                    <h3 className="text-xl font-bold text-foreground mb-2 group-hover:text-secondary transition-colors">
                      {video.title}
                    </h3>
                    <p className="text-foreground/70 text-sm">
                      {video.story || video.description}
                    </p>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          )}
        </div>
      </section>
    </div>
  );
};

const getDefaultVideos = (): Video[] => [
  {
    _id: "1",
    title: "Safari Adventures: The Great Migration",
    category: "Safari",
    thumbnailUrl:
      "https://images.unsplash.com/photo-1503046891726-36bde2e63d7d?w=600&h=400&fit=crop",
    story:
      "Follow millions of wildebeest and zebras on their epic journey across the Serengeti.",
  },
  {
    _id: "2",
    title: "Predators in Action: The Hunt",
    category: "Predators",
    thumbnailUrl:
      "https://images.unsplash.com/photo-1431278997846-ec2b6e7bdf67?w=600&h=400&fit=crop",
    story:
      "Experience the thrilling moment when apex predators showcase their hunting prowess.",
  },
  {
    _id: "3",
    title: "Arctic Explorer: Polar Life",
    category: "Arctic",
    thumbnailUrl:
      "https://images.unsplash.com/photo-1451157925148-ce538e0201a7?w=600&h=400&fit=crop",
    story:
      "Discover the harsh beauty of the Arctic and the remarkable creatures.",
  },
];

export default Videos;
