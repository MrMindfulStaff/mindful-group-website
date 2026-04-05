import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import About from "@/components/About";
import ImpactMetrics from "@/components/ImpactMetrics";
import Programs from "@/components/Programs";
import SupportServices from "@/components/SupportServices";
import BoardTeam from "@/components/BoardTeam";
import Partners from "@/components/Partners";
import BlogPreview from "@/components/BlogPreview";
import CallToAction from "@/components/CallToAction";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <About />
        <ImpactMetrics />
        <Programs />
        <SupportServices />
        <BoardTeam />
        <Partners />
        <BlogPreview />
        <CallToAction />
      </main>
      <Footer />
    </>
  );
}
