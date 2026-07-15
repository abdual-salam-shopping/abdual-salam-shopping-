import Nav from "@/components/Nav";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Collections from "@/components/Collections";
import Policy from "@/components/Policy";
import Contact from "@/components/Contact";
import { Footer, WhatsAppFloat } from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Nav />
      <Hero />
      <div className="stitch-band small"></div>
      <About />
      <Collections />
      <Policy />
      <Contact />
      <Footer />
      <WhatsAppFloat />
    </>
  );
}
