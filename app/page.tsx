import SmoothScroll from "@/components/SmoothScroll";
import Motion from "@/components/Motion";
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Programmes from "@/components/Programmes";
import Ensembles from "@/components/Ensembles";
import Admissions from "@/components/Admissions";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <SmoothScroll />
      <Motion />
      <Header />
      <main>
        <Hero />
        <About />
        <Programmes />
        <Ensembles />
        <Admissions />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
