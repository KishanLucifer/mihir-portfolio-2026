// "use client";

// import { useLocation } from "react-router-dom";
// import { useEffect } from "react";
// import { motion } from "framer-motion";
// import { Link } from "react-router-dom";
// import { ChevronRight } from "lucide-react";

// const NotFound = () => {
//   const location = useLocation();

//   useEffect(() => {
//     console.error(
//       "404 Error: User attempted to access non-existent route:",
//       location.pathname
//     );
//   }, [location.pathname]);

//   return (
//     <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-background to-muted/30 pt-20">
//       <motion.div
//         initial={{ opacity: 0, y: 30 }}
//         animate={{ opacity: 1, y: 0 }}
//         transition={{ duration: 0.6 }}
//         className="text-center px-4 max-w-md">
//         <motion.div
//           animate={{ scale: [1, 1.05, 1] }}
//           transition={{ repeat: Infinity, duration: 3 }}
//           className="mb-8">
//           <h1 className="font-serif text-9xl font-bold text-foreground/20 mb-4">
//             404
//           </h1>
//         </motion.div>

//         <h2 className="font-serif text-4xl font-bold text-foreground mb-4">
//           Page Not Found
//         </h2>

//         <p className="text-lg text-foreground/70 mb-8">
//           Sorry, the page you're looking for doesn't exist. This section is
//           coming soon or may have moved.
//         </p>

//         <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
//           <Link
//             href="/"
//             className="inline-flex items-center gap-2 px-6 py-3 bg-secondary text-secondary-foreground font-semibold rounded-lg hover:bg-secondary/90 transition-colors">
//             Return to Home
//             <ChevronRight className="w-5 h-5" />
//           </Link>
//         </motion.div>

//         <p className="text-sm text-foreground/60 mt-12">
//           If you think this is a mistake, please contact us at{" "}
//           <a
//             href="mailto:contact@wildlife.com"
//             className="text-secondary hover:underline">
//             contact@wildlife.com
//           </a>
//         </p>
//       </motion.div>
//     </div>
//   );
// };

// export default NotFound;
