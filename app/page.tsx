import About from "@/components/About";
import Contact from "@/components/Contact";
import GalleryPreview from "@/components/GalleryPreview";
import Hero from "@/components/Hero";
import Services from "@/components/Services";
import SignatureCollections from "@/components/SignatureCollections";

export default function Home() {
  return (
    <>
      <Hero />
      <SignatureCollections />
      <About />
      <Services />
      <GalleryPreview />
      <Contact />
    </>
  );
}
