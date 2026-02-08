// "use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { ParallaxSectionProps } from "../typings";

export const ParallaxSection = ({
  children,
  backgroundImage,
  offset = -50,
  className = "",
}: ParallaxSectionProps) => {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });

  const y = useTransform(scrollYProgress, [0, 1], [0, offset]);

  return (
    <div ref={ref} className={`relative overflow-hidden ${className}`}>
      {backgroundImage && (
        <motion.div
          style={{
            backgroundImage: `url('${backgroundImage}')`,
            backgroundSize: "cover",
            backgroundPosition: "center",
            y,
          }}
          className="absolute inset-0 -z-10"
        />
      )}
      <motion.div
        style={{ y: useTransform(scrollYProgress, [0, 1], [0, offset / 2]) }}>
        {children}
      </motion.div>
    </div>
  );
};

// Parallax Horizontal Scroll
export const ParallaxHorizontal = ({
  items,
  className = "",
}: {
  items: React.ReactNode[];
  className?: string;
}) => {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  return (
    <div ref={ref} className={`relative overflow-hidden ${className}`}>
      <motion.div className="flex gap-4">
        {items.map((item, index) => (
          <motion.div
            key={index}
            style={{
              x: useTransform(
                scrollYProgress,
                [0, 1],
                [100 * (index + 1), -100 * (index + 1)]
              ),
            }}
            className="flex-shrink-0">
            {item}
          </motion.div>
        ))}
      </motion.div>
    </div>
  );
};

// Parallax Fade
export const ParallaxFade = ({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) => {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  const opacity = useTransform(scrollYProgress, [0, 0.5, 1], [0, 1, 0]);
  const scale = useTransform(scrollYProgress, [0, 0.5, 1], [0.8, 1, 1.2]);

  return (
    <motion.div
      ref={ref}
      style={{ opacity, scale }}
      className={`relative ${className}`}>
      {children}
    </motion.div>
  );
};

// Parallax Text
export const ParallaxText = ({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) => {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 80%", "end 50%"],
  });

  const y = useTransform(scrollYProgress, [0, 1], [100, -100]);

  return (
    <motion.div ref={ref} style={{ y }} className={`relative ${className}`}>
      {children}
    </motion.div>
  );
};
