import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { About } from "@/components/About";
import { Experience } from "@/components/Experience";
import { Projects } from "@/components/Projects";
import { Education } from "@/components/Education";
import { Contact } from "@/components/Contact";
import { Footer } from "./components/Footer";
import { MouseGlow } from "./components/MouseGlow";
import { BlobGlow } from "./components/BlobGlow";

export default function App() {
  return (
    <div className="min-h-screen font-sans text-foreground">
      <BlobGlow />
      <MouseGlow />
      <Navbar />
      <main>
        <Hero />
        <About />
        <Experience />
        <Projects />
        <Education />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
