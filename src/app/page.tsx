import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Mission from "@/components/Mission";
import ImpactMetrics from "@/components/ImpactMetrics";
import Initiatives from "@/components/Initiatives";
import FeaturedStory from "@/components/FeaturedStory";
import Partners from "@/components/Partners";
import CallToAction from "@/components/CallToAction";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Mission />
        <ImpactMetrics />
        <Initiatives />
        <FeaturedStory />
        <Partners />
        <CallToAction />
      </main>
      <Footer />
    </>
  );
}
