import Hero from "@/components/Hero";
import About from "@/components/About";
import Projects from "@/components/Projects";
import Services from "@/components/Services";
import ProcessTimeline from "@/components/ProcessTimeline";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main className="bg-midnight">
      <Hero />
      <About />
      <Projects />
      <Services />
      <ProcessTimeline />
      <Footer />
    </main>
  );
}
