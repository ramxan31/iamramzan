import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import TechStack from "@/components/TechStack";
import Projects from "@/components/Projects";
import Workflow from "@/components/Workflow";
import ContactCTA from "@/components/ContactCTA";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col bg-[#09090b] text-zinc-100">
      <Navbar />
      <main className="flex-1">
        <Hero />
        <TechStack />
        <Projects />
        <Workflow />
        <ContactCTA />
      </main>
      <Footer />
    </div>
  );
}
