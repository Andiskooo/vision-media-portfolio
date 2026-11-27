import Nav from "@/components/Nav";
import Hero from "@/components/Hero";
import Marquee from "@/components/Marquee";
import Why from "@/components/Why";
import Work from "@/components/Work";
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
        <Work />
        <Contact />
        <Newsletter />
        <DealStrip />
      </main>
      <Footer />
    </>
  );
}
