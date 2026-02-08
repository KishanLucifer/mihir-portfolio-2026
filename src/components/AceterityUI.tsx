"use client";

import { motion } from "framer-motion";
import React from "react";

// Modern Button Component
export const ModernButton = ({
  children,
  onClick,
  className = "",
  variant = "primary",
}: {
  children: React.ReactNode;
  onClick?: () => void;
  className?: string;
  variant?: "primary" | "secondary" | "outline";
}) => {
  const baseStyles =
    "px-6 py-3 font-semibold rounded-lg transition-all duration-300";

  const variants = {
    primary:
      "bg-secondary text-secondary-foreground hover:shadow-lg hover:shadow-secondary/50",
    secondary:
      "bg-primary text-primary-foreground hover:shadow-lg hover:shadow-primary/50",
    outline:
      "border border-foreground/20 text-foreground hover:bg-foreground/5",
  };

  return (
    <motion.button
      whileHover={{ scale: 1.05, y: -2 }}
      whileTap={{ scale: 0.95 }}
      onClick={onClick}
      className={`${baseStyles} ${variants[variant]} ${className}`}>
      {children}
    </motion.button>
  );
};

// Smooth Scroll Indicator
export const ScrollIndicator = () => {
  const [scrollProgress, setScrollProgress] = React.useState(0);

  React.useEffect(() => {
    const handleScroll = () => {
      const scrollHeight =
        document.documentElement.scrollHeight -
        document.documentElement.clientHeight;
      const scrolled = window.scrollY;
      const progress = scrollHeight > 0 ? (scrolled / scrollHeight) * 100 : 0;
      setScrollProgress(progress);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <motion.div
      className="fixed top-0 left-0 h-1 bg-gradient-to-r from-secondary to-accent z-50"
      initial={{ width: "0%" }}
      animate={{ width: `${scrollProgress}%` }}
      transition={{ duration: 0.1, ease: "easeOut" }}
    />
  );
};

// Animated Card
export const AnimatedCard = ({
  children,
  className = "",
  onClick,
}: {
  children: React.ReactNode;
  className?: string;
  onClick?: () => void;
}) => {
  return (
    <motion.div
      whileHover={{ y: -8, boxShadow: "0 20px 40px rgba(0, 0, 0, 0.15)" }}
      whileTap={{ scale: 0.98 }}
      onClick={onClick}
      className={`rounded-xl bg-white dark:bg-slate-900 border border-foreground/10 transition-all duration-300 ${className}`}>
      {children}
    </motion.div>
  );
};

// Gradient Text
export const GradientText = ({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) => {
  return (
    <span
      className={`bg-gradient-to-r from-secondary to-accent bg-clip-text text-transparent ${className}`}>
      {children}
    </span>
  );
};

// Floating Badge
export const FloatingBadge = ({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) => {
  return (
    <motion.div
      animate={{ y: [0, -10, 0] }}
      transition={{ repeat: Infinity, duration: 3 }}
      className={`inline-block px-4 py-2 rounded-full backdrop-blur-md bg-secondary/30 border border-secondary/50 text-secondary text-sm font-medium ${className}`}>
      {children}
    </motion.div>
  );
};

// Smooth Divider
export const SmoothDivider = () => {
  return (
    <motion.div
      initial={{ opacity: 0, scaleX: 0 }}
      whileInView={{ opacity: 1, scaleX: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.8 }}
      className="h-1 bg-gradient-to-r from-transparent via-primary to-transparent"
    />
  );
};

// Hover Card with Parallax
export const HoverCard = ({
  children,
  image,
  title,
  className = "",
}: {
  children?: React.ReactNode;
  image?: string;
  title?: string;
  className?: string;
}) => {
  const [mousePosition, setMousePosition] = React.useState({ x: 0, y: 0 });
  const cardRef = React.useRef<HTMLDivElement>(null);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;

    const rect = cardRef.current.getBoundingClientRect();
    const x = (e.clientX - rect.left - rect.width / 2) / 20;
    const y = (e.clientY - rect.top - rect.height / 2) / 20;

    setMousePosition({ x, y });
  };

  const handleMouseLeave = () => {
    setMousePosition({ x: 0, y: 0 });
  };

  return (
    <motion.div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      animate={{ rotateX: mousePosition.y, rotateY: mousePosition.x }}
      transition={{ type: "spring", stiffness: 100, damping: 10 }}
      className={`rounded-xl overflow-hidden bg-white dark:bg-slate-900 ${className}`}
      style={{ perspective: 1000 }}>
      {image && (
        <div className="relative h-48 overflow-hidden">
          <motion.img
            src={image}
            alt={title}
            animate={{
              scale:
                1 +
                Math.sqrt(mousePosition.x ** 2 + mousePosition.y ** 2) / 100,
            }}
            transition={{ type: "spring", stiffness: 300, damping: 30 }}
            className="w-full h-full object-cover"
          />
        </div>
      )}
      <div className="p-6">
        {title && (
          <h3 className="font-semibold text-foreground mb-2">{title}</h3>
        )}
        {children}
      </div>
    </motion.div>
  );
};

// Text Reveal on Scroll
export const RevealText = ({
  children,
  className = "",
}: {
  children: string;
  className?: string;
}) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.8, ease: "easeOut" }}
      className={className}>
      {children}
    </motion.div>
  );
};

// Animated Background Gradient
export const AnimatedBackgroundGradient = ({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) => {
  return (
    <div
      className={`relative overflow-hidden ${className}`}
      style={{
        background:
          "linear-gradient(-45deg, #ee7752, #e73c7e, #23a6d5, #23d5ab)",
        backgroundSize: "400% 400%",
        animation: "gradient 15s ease infinite",
      }}>
      <style>{`
        @keyframes gradient {
          0% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
          100% { background-position: 0% 50%; }
        }
      `}</style>
      {children}
    </div>
  );
};
