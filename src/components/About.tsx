"use client";

import { motion } from "framer-motion";
import { Award, Book, Globe } from "lucide-react";
import { useState, useEffect } from "react";
import { AUTHOR_QUERY, fetchFromSanity } from "../lib/sanityClient";
import { Author } from "../typings";

export default function About() {
  const [author, setAuthor] = useState<Author | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchAuthor = async () => {
      try {
        setLoading(true);

        if (!process.env.NEXT_PUBLIC_SANITY_PROJECT_ID) {
          console.warn(
            "Sanity project ID not configured. Using fallback data."
          );
          setAuthor(getDefaultAuthor());
          return;
        }

        const data = await fetchFromSanity(AUTHOR_QUERY);
        setAuthor(data);
      } catch (error) {
        console.error("Error fetching author data:", error);
        setAuthor(getDefaultAuthor());
      } finally {
        setLoading(false);
      }
    };

    fetchAuthor();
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
          <p className="text-foreground/70">Loading...</p>
        </div>
      </div>
    );
  }

  const authorData = author || getDefaultAuthor();

  const achievements = [
    {
      icon: Award,
      title: "Awards & Recognition",
      items:
        authorData.awards?.map(
          (a) => `${a.title} ${a.year ? `(${a.year})` : ""}`
        ) || [],
    },
    {
      icon: Book,
      title: "Publications & Books",
      items:
        authorData.publications?.map(
          (p) => `${p.title} ${p.year ? `(${p.year})` : ""}`
        ) || [],
    },
    {
      icon: Globe,
      title: "Achievements",
      items:
        authorData.achievements?.map((a) => `${a.title} - ${a.description}`) ||
        [],
    },
  ];

  return (
    <div className="w-full pt-20">
      {/* Header */}
      <section
        id="about"
        className="py-16 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-primary/10 to-background">
        <div className="max-w-7xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}>
            <h1 className="text-5xl sm:text-6xl font-bold text-foreground mb-4">
              About the Photographer
            </h1>
            <p className="text-lg text-foreground/70 max-w-2xl mx-auto">
              Dedicated to capturing nature`s most precious moments and
              promoting conservation.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Main Story */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-background">
        <div className="max-w-5xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-20">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}>
              <div className="relative h-96 rounded-lg overflow-hidden">
                <img
                  src={
                    authorData.image ||
                    "https://images.unsplash.com/photo-1500462918059-b1a0cb97abda?w=800&h=800&fit=crop"
                  }
                  alt={authorData.name || "Wildlife Photographer"}
                  className="w-full h-full object-cover"
                />
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}>
              <h2 className="text-4xl font-bold text-foreground mb-4">
                A Lifelong Passion for Nature
              </h2>
              <p className="text-foreground/70 mb-4 leading-relaxed">
                {authorData.bio ||
                  "For over three decades, I've dedicated my career to documenting the world's most extraordinary wildlife. What began as a childhood fascination with animals has evolved into a mission to protect them through the power of photography."}
              </p>
              <p className="text-foreground/70 mb-4 leading-relaxed">
                Every photograph I capture is more than just an image—it`s a
                story, a moment of connection between humanity and nature, and a
                plea for conservation. I`ve traveled to the remotest corners of
                our planet, enduring extreme climates and challenging conditions
                to bring you intimate glimpses into the lives of Earth`s most
                remarkable creatures.
              </p>
              <p className="text-foreground/70 leading-relaxed">
                My work has been recognized internationally, but my greatest
                satisfaction comes from knowing that these images inspire people
                to care about wildlife and support conservation efforts
                worldwide.
              </p>
            </motion.div>
          </div>

          {/* Statistics */}
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-20 py-12 bg-muted/50 rounded-lg px-6">
            <div className="text-center">
              <p className="text-4xl font-bold text-primary mb-2">
                {authorData.yearsOfExperience || 30}+
              </p>
              <p className="text-foreground/70 text-sm">Years Experience</p>
            </div>
            <div className="text-center">
              <p className="text-4xl font-bold text-primary mb-2">500+</p>
              <p className="text-foreground/70 text-sm">Published Works</p>
            </div>
            <div className="text-center">
              <p className="text-4xl font-bold text-primary mb-2">30+</p>
              <p className="text-foreground/70 text-sm">Countries Visited</p>
            </div>
            <div className="text-center">
              <p className="text-4xl font-bold text-primary mb-2">
                {authorData.awards?.length || 15}+
              </p>
              <p className="text-foreground/70 text-sm">Major Awards</p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Achievements */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-muted/30">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16">
            <h2 className="text-4xl font-bold text-foreground mb-4">
              Achievements & Recognition
            </h2>
            <p className="text-lg text-foreground/70">
              Recognition from the world`s leading organizations and
              institutions
            </p>
          </motion.div>

          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {achievements.map((section, idx) => {
              const IconComponent = section.icon;
              return (
                <motion.div
                  key={idx}
                  variants={itemVariants}
                  className="bg-white dark:bg-card rounded-lg p-8">
                  <div className="flex items-center gap-3 mb-6">
                    <div className="w-12 h-12 rounded-lg bg-secondary/20 flex items-center justify-center">
                      <IconComponent className="w-6 h-6 text-secondary" />
                    </div>
                    <h3 className="text-2xl font-bold text-foreground">
                      {section.title}
                    </h3>
                  </div>
                  {section.items.length > 0 ? (
                    <ul className="space-y-3">
                      {section.items.slice(0, 5).map((item, i) => (
                        <li
                          key={i}
                          className="flex items-start gap-3 text-foreground/70">
                          <span className="w-1.5 h-1.5 rounded-full bg-secondary mt-2 flex-shrink-0" />
                          <span className="text-sm">{item}</span>
                        </li>
                      ))}
                    </ul>
                  ) : (
                    <p className="text-foreground/70 text-sm">
                      No items available
                    </p>
                  )}
                </motion.div>
              );
            })}
          </motion.div>
        </div>
      </section>

      {/* Mission Statement */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-background">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}>
            <h2 className="text-4xl font-bold text-foreground mb-6">
              Mission: Inspire, Document, Protect
            </h2>
            <p className="text-lg text-foreground/70 leading-relaxed mb-6">
              Through my work, I aim to inspire people to appreciate and protect
              our planet`s extraordinary wildlife. Every image is a testament to
              nature`s beauty and a reminder of our responsibility as stewards
              of the Earth. I believe that photography has the power to bridge
              the gap between wildlife and humanity, creating empathy and
              driving meaningful conservation action.
            </p>
            <p className="text-lg text-foreground/70 leading-relaxed">
              When you support my work, you`re not just celebrating beautiful
              images—you`re investing in wildlife conservation and protection
              for future generations.
            </p>
          </motion.div>
        </div>
      </section>
    </div>
  );
}

const getDefaultAuthor = (): Author => ({
  name: "Wildlife Photographer",
  bio: "For over three decades, I've dedicated my career to documenting the world's most extraordinary wildlife.",
  image:
    "https://images.unsplash.com/photo-1500462918059-b1a0cb97abda?w=800&h=800&fit=crop",
  yearsOfExperience: 30,
  awards: [
    { title: "National Geographic Photography Award", year: 2023 },
    { title: "Smithsonian Conservation Photography Prize", year: 2022 },
    { title: "International Wildlife Film Festival Gold", year: 2021 },
  ],
  publications: [
    { title: "The Untamed World: A Journey Through Nature", year: 2023 },
    { title: "African Odyssey: Stories Behind the Lens", year: 2021 },
  ],
});
