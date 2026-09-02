import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Marquee from "@/components/Marquee";
import BrandStatement from "@/components/BrandStatement";
import About from "@/components/About";
import Services from "@/components/Services";
import Booking from "@/components/Booking";
import Benefits from "@/components/Benefits";
import ContentSection from "@/components/ContentSection";
import ClinicJourney from "@/components/ClinicJourney";
import FAQ from "@/components/FAQ";
import FinalCTA from "@/components/FinalCTA";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Marquee />
        <BrandStatement />
        <About />
        <Services />
        <Booking />
        <Benefits />
        <ContentSection />
        <ClinicJourney />
        <FAQ />
        <FinalCTA />
      </main>
      <Footer />
    </>
  );
}
