import About from "@/components/About";
import Chatbot from "@/components/Chatbot";
import CustomCursor from "@/components/CustomCursor";
import FooterCTA from "@/components/FooterCTA";
import Image from "next/image";

export default function Home() {
  return (
    <div>
      <About />
      <FooterCTA />
      <Chatbot />
      <CustomCursor />
    </div>
  );
}
