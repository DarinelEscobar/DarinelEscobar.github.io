import Projects from "@/components/Projects/Projects";
import ContactMe from "@/components/ContactMe/ContactMe";
import MainContent from "./MainContent";
import Skills from "./Skills";

export default function HomePage() {
  return (
    <>
      <MainContent />
      <Projects layoutMode="section" />
      <Skills />
      <ContactMe />
    </>
  );
}
