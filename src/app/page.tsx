import About from "@/components/About";
import BuildingIdeas from "@/components/BuildingIdeas";
import Chatbot from "@/components/Chatbot";
import CustomCursor from "@/components/CustomCursor";
import FooterCTA from "@/components/FooterCTA";
import Hero from "@/components/Hero";
import Projects from "@/components/Projects";
import ServicesBanner from "@/components/ServicesBanner";
import Skills from "@/components/Skills";
import Image from "next/image";

export default function Home() {
  return (
    <div>
      <Hero />
      <About />
      <ServicesBanner />
      <Skills />
      <Projects />
      <BuildingIdeas />
      <FooterCTA />
      <Chatbot />
      <CustomCursor />
    </div>
  );
}
