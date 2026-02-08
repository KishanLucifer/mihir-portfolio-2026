import About from "../components/About";
import Contact from "../components/Contact";
import Footer from "../components/Footer";
import Gallery from "../components/Gallery";
import GalleryDetail from "../components/GalleryDetail";
import Header from "../components/Header";
import Hero from "../components/Hero";
import Videos from "../components/Videos";

export default function Home() {
  return (
    <>
      <Header />
      <Hero />
      <Gallery />
      <GalleryDetail />
      <Videos />
      <About />
      <Contact />
      <Footer />
    </>
  );
}
