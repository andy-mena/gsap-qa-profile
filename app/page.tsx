import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Experience from "@/components/Experience";
import Marquee from "@/components/Marquee";
import Projects from "@/components/Projects";
import Skills from "@/components/Skills";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Experience />
        <Marquee />
        <Projects />
        <Skills />
        <Marquee
          reverse
          variant="cobalt"
          items={[
            "HABLEMOS",
            "EMAIL",
            "GITHUB",
            "LINKEDIN",
            "TALK TO ME",
            "QA CONTRATABLE",
          ]}
        />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
