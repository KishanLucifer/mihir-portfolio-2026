"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, Moon, Sun } from "lucide-react";
import { useTheme } from "next-themes";
import { ScrollIndicator } from "./AceterityUI";
import { usePathname } from "next/navigation";

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [headerVisible, setHeaderVisible] = useState(true);
  const [lastScrollY, setLastScrollY] = useState(0);
  const pathname = usePathname();
  const { theme, setTheme } = useTheme();

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;

      // Show header if scrolling up or at the top
      if (currentScrollY < lastScrollY || currentScrollY < 100) {
        setHeaderVisible(true);
      } else if (currentScrollY > 300) {
        // Hide header if scrolling down
        setHeaderVisible(false);
      }

      setIsScrolled(currentScrollY > 50);
      setLastScrollY(currentScrollY);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [lastScrollY]);

  const closeMobileMenu = () => {
    setMobileMenuOpen(false);
  };

  // useEffect(() => {
  //   setMobileMenuOpen(false);
  // }, [pathname]);

  const navLinks = [
    { label: "Home", href: "/" },
    { label: "Gallery", href: "/gallery" },
    { label: "Videos", href: "/videos" },
    { label: "About", href: "/about" },
    { label: "Contact", href: "/contact" },
  ];

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
      // setMobileMenuOpen(false);
      closeMobileMenu();
    }
  };

  const isHome = pathname === "/";

  return (
    <>
      <div className="flex flex-col bg-background ">
        {/* Scroll Progress Indicator */}
        <ScrollIndicator />
        {/* Floating Header */}
        <AnimatePresence>
          {headerVisible && (
            <motion.header
              initial={{ y: -100, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: -100, opacity: 0 }}
              transition={{ duration: 0.3, ease: "easeInOut" }}
              className="fixed top-0 left-0 right-0 z-50 border-b border-border/10 backdrop-blur-md">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between items-center h-16">
                  {/* Logo */}
                  <Link href="/" className="flex items-center gap-2 group">
                    <div className="w-10 h-10 bg-gradient-to-br from-primary to-accent rounded-lg flex items-center justify-center text-white font-serif font-bold text-lg">
                      W
                    </div>
                    <span className="font-serif font-bold text-lg  text-foreground hidden sm:inline">
                      Wildlife
                    </span>
                  </Link>

                  {/* Desktop Navigation */}
                  <nav className="hidden font-white md:flex items-center gap-8 text-amber-50">
                    {isHome ? (
                      <>
                        <button
                          onClick={() => scrollToSection("hero")}
                          className="text-sm font-medium text-foreground/80 hover:text-primary transition-colors">
                          Home
                        </button>
                        <button
                          onClick={() => scrollToSection("gallery")}
                          className="text-sm font-medium text-foreground/80 hover:text-primary transition-colors">
                          Gallery
                        </button>
                        <button
                          onClick={() => scrollToSection("videos")}
                          className="text-sm font-medium text-foreground/80 hover:text-primary transition-colors">
                          Videos
                        </button>
                        <button
                          onClick={() => scrollToSection("about")}
                          className="text-sm font-medium text-foreground/80 hover:text-primary transition-colors">
                          About
                        </button>
                        <button
                          onClick={() => scrollToSection("contact")}
                          className="text-sm font-medium text-foreground/80 hover:text-primary transition-colors">
                          Contact
                        </button>
                      </>
                    ) : (
                      <>
                        <Link
                          href="/"
                          className="text-sm font-medium text-foreground/80 hover:text-primary transition-colors">
                          Home
                        </Link>
                        <Link
                          href="/gallery"
                          className="text-sm font-medium text-foreground/80 hover:text-primary transition-colors">
                          Gallery
                        </Link>
                        <Link
                          href="/videos"
                          className="text-sm font-medium text-foreground/80 hover:text-primary transition-colors">
                          Videos
                        </Link>
                        <Link
                          href="/about"
                          className="text-sm font-medium text-foreground/80 hover:text-primary transition-colors">
                          About
                        </Link>
                        <Link
                          href="/contact"
                          className="text-sm font-medium text-foreground/80 hover:text-primary transition-colors">
                          Contact
                        </Link>
                      </>
                    )}
                  </nav>

                  {/* Theme Toggle & CTA Button */}
                  <div className="flex items-center gap-3">
                    <motion.button
                      onClick={() =>
                        setTheme(theme === "dark" ? "light" : "dark")
                      }
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.95 }}
                      className="p-2 rounded-lg hover:bg-muted dark:hover:bg-slate-800 transition-colors">
                      {theme === "dark" ? (
                        <Sun className="w-5 h-5 text-foreground" />
                      ) : (
                        <Moon className="w-5 h-5 text-foreground" />
                      )}
                    </motion.button>

                    <motion.a
                      href="#contact"
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      className="hidden sm:inline-block px-6 py-2 bg-secondary text-secondary-foreground font-medium rounded-lg hover:bg-secondary/90 transition-colors">
                      Get Started
                    </motion.a>

                    {/* Mobile Menu Button */}
                    <button
                      onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                      className="md:hidden p-2 rounded-lg hover:bg-muted dark:hover:bg-slate-800 transition-colors">
                      {mobileMenuOpen ? (
                        <X className="w-6 h-6 text-foreground" />
                      ) : (
                        <Menu className="w-6 h-6 text-foreground" />
                      )}
                    </button>
                  </div>
                </div>

                {/* Mobile Navigation */}
                <motion.nav
                  initial={{ opacity: 0, height: 0 }}
                  animate={{
                    opacity: mobileMenuOpen ? 1 : 0,
                    height: mobileMenuOpen ? "auto" : 0,
                  }}
                  transition={{ duration: 0.3 }}
                  className="md:hidden overflow-hidden border-t border-border/10">
                  <div className="px-4 py-4 space-y-3">
                    {isHome ? (
                      <>
                        {navLinks.map((link) => (
                          <button
                            key={link.label}
                            onClick={() =>
                              scrollToSection(link.label.toLowerCase())
                            }
                            className="block w-full text-left px-4 py-2 text-sm font-medium text-foreground/80 hover:text-primary hover:bg-muted rounded transition-colors">
                            {link.label}
                          </button>
                        ))}
                      </>
                    ) : (
                      <>
                        {navLinks.map((link) => (
                          <Link
                            key={link.label}
                            href={link.href}
                            className="block px-4 py-2 text-sm font-medium text-foreground/80 hover:text-primary hover:bg-muted rounded transition-colors">
                            {link.label}
                          </Link>
                        ))}
                      </>
                    )}
                  </div>
                </motion.nav>
              </div>
            </motion.header>
          )}
        </AnimatePresence>
        {/* Main Content */}
        {/* <main className="flex-1 pt-16">{children}</main> */}{" "}
      </div>
    </>
  );
}
