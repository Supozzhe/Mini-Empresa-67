import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import GamesGrid from "@/components/GamesGrid";
import CoachCatalog from "@/components/CoachCatalog";
import HowItWorks from "@/components/HowItWorks";
import Testimonials from "@/components/Testimonials";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <HeroSection />
        <GamesGrid />
        <CoachCatalog />
        <HowItWorks />
        <Testimonials />
      </main>
      <Footer />
    </>
  );
}
