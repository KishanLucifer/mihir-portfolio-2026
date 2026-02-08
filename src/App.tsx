// import "./global.css";

// import { createRoot } from "react-dom/client";
// import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
// import { BrowserRouter, Routes, Route } from "react-router-dom";
// import Index from "./components/Index";
// import NotFound from "./components/NotFound";
// import Gallery from "./components/Gallery";
// import GalleryDetail from "./components/GalleryDetail";
// import Videos from "./components/Videos";
// import About from "./components/About";
// import Contact from "./components/Contact";
// import Layout from "./components/Layout";

// const queryClient = new QueryClient();

// const AppRoutes = () => (
//   <Routes>
//     <Route path="/" element={<Index />} />
//     <Route path="/gallery" element={<Gallery />} />
//     <Route path="/gallery/:category" element={<GalleryDetail />} />
//     <Route path="/videos" element={<Videos />} />
//     <Route path="/about" element={<About />} />
//     <Route path="/contact" element={<Contact />} />
//     {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
//     <Route path="*" element={<NotFound />} />
//   </Routes>
// );

// const App = () => (
//   <QueryClientProvider client={queryClient}>
//     <BrowserRouter>
//       <Layout>
//         <AppRoutes />
//       </Layout>
//     </BrowserRouter>
//   </QueryClientProvider>
// );

// createRoot(document.getElementById("root")!).render(<App />);
