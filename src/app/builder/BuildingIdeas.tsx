import About from "@/components/About";
import BuildingIdeas from "@/components/BuildingIdeas";
import Chatbot from "@/components/Chatbot";
import CustomCursor from "@/components/CustomCursor";
import Image from "next/image";

export default function Home() {
  return (
    <div>
      <BuildingIdeas />
      <Chatbot />
      <CustomCursor />
    </div>
  );
}
