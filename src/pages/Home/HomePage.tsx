import { Suspense, lazy } from "react";
import Projects from "@/components/Projects/Projects";
import ContactMe from "@/components/ContactMe/ContactMe";
import MainContent from "./MainContent";

const Skills = lazy(() => import("./Skills"));

export default function HomePage() {
  return (
    <>
      <MainContent />
      <Projects layoutMode="section" />
      <Suspense fallback={null}>
        <Skills />
      </Suspense>
      <ContactMe />
    </>
  );
}
