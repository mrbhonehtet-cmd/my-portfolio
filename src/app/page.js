import NavBar from "./components/NavBar";
import Hero from "./components/Hero";
import About from "./components/About";
import Skills from "./components/Skills";
import Projects from "./components/Projects";
import ImageGallery from "./components/image-gallery";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import Scroll3DBackground from "./components/Scroll3DBackground";

export default function Home() {
  return (
    <div className="relative min-h-screen bg-[#060d10] text-[#eef8f7] overflow-x-clip">
      {/* Persistent Soft-Blur Ambient Liquid Atmosphere (60-30-10 refraction layer) */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
      >
        <div className="creative-grid absolute inset-0 opacity-70" />
        <div className="ambient-orb absolute -top-32 -left-24 h-[460px] w-[460px] rounded-full bg-[#4af0dc]/[0.09] blur-[130px]" />
        <div
          className="ambient-orb absolute top-[34%] -right-32 h-[520px] w-[520px] rounded-full bg-[#1b7a85]/[0.16] blur-[150px]"
          style={{ animationDelay: "-5s" }}
        />
        <div
          className="ambient-orb absolute bottom-[-10%] left-[22%] h-[440px] w-[440px] rounded-full bg-[#4af0dc]/[0.07] blur-[140px]"
          style={{ animationDelay: "-9s" }}
        />
      </div>

      {/* Persistent Scroll-Interactive 3D Sculpture (Hero -> Scaled Background) */}
      <Scroll3DBackground />

      <div className="relative z-10">
        <NavBar />
        <main>
          <Hero />
          <About />
          <Projects />
          <ImageGallery />
          <Skills />

          <Contact />
        </main>
        <Footer />
      </div>
    </div>
  );
}
