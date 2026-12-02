import { Navbar } from "@/components/navbar";
import { Hero } from "@/components/hero";
import { About } from "@/components/about";
import { Skills } from "@/components/skills";
import { FeaturedDevHire } from "@/components/featured-devhire";
import { ProjectsGrid } from "@/components/projects-grid";
import { Timeline } from "@/components/timeline";
import { Contact } from "@/components/contact";
import { Footer } from "@/components/footer";

export default function HomePage() {
  return (
    <div className="flex min-h-screen flex-col bg-[#04060a] text-slate-100">
      <Navbar />
      <main id="main-content" className="flex-1">
        <Hero />
        <About />
        <Skills />
        <FeaturedDevHire />
        <ProjectsGrid />
        <Timeline />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
