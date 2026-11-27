import Nav from "@/components/Nav";
import Hero from "@/components/Hero";
import Marquee from "@/components/Marquee";
import Why from "@/components/Why";
import HowItWorks from "@/components/HowItWorks";
import Work from "@/components/Work";
import Testimonials from "@/components/Testimonials";
import Results from "@/components/Results";
import Faq from "@/components/Faq";
import Contact from "@/components/Contact";
import Newsletter from "@/components/Newsletter";
import DealStrip from "@/components/DealStrip";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Nav />
      <main>
        <Hero />
        <Marquee />
        <Why />
        <HowItWorks />
        <Work />
        <Testimonials />
        <Results />
        <Faq />
        <Contact />
        <Newsletter />
        <DealStrip />
      </main>
      <Footer />
    </>
  );
}
