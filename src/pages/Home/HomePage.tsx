import { useEffect, useRef } from "react";
import Header from "@/components/Header/Header";
import Footer from "@/components/Footer/Footer";
import ContactMe from "@/components/ContactMe/ContactMe";
import ProjectCaseDialog from "@/components/Projects/ProjectCaseDialog";
import FeaturedProjects from "@/components/Projects/FeaturedProjects";
import AboutMe from "./AboutMe";
import MainContent from "./MainContent";
import Skills from "./Skills";

export default function HomePage() {
  const mainRef = useRef<HTMLElement>(null);
  const featuredRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const sections = Array.from(mainRef.current?.querySelectorAll<HTMLElement>(":scope > section") ?? []);
    const saved = Number.parseInt(localStorage.getItem("activeSection") ?? "0", 10);
    // The former final screen is now part of Contact.
    if (saved > 0) sections[Math.min(saved, sections.length - 1)]?.scrollIntoView();
    function rememberSection() {
      const line = window.innerHeight * 0.35;
      const index = sections.reduce((active, section, i) => section.getBoundingClientRect().top <= line ? i : active, 0);
      localStorage.setItem("activeSection", String(index));
    }
    window.addEventListener("scroll", rememberSection, { passive: true });
    return () => window.removeEventListener("scroll", rememberSection);
  }, []);

  function viewProjects() {
    featuredRef.current?.scrollIntoView();
    featuredRef.current?.focus({ preventScroll: true });
  }

  return (
    <main id="main-container" ref={mainRef} className="home-page bg-whi text-dar">
      <Header />
      <section><MainContent onViewProjects={viewProjects} /></section>
      <section><AboutMe /></section>
      <section ref={featuredRef} tabIndex={-1}><FeaturedProjects /></section>
      <section><Skills /></section>
      <section><ContactMe /></section>
      <Footer />
      <ProjectCaseDialog />
    </main>
  );
}
