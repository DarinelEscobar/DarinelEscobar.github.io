import { useLayoutEffect } from "react";
import Header from "@/components/Header/Header";
import Projects from "@/components/Projects/Projects";

export default function Project() {
  useLayoutEffect(() => { window.scrollTo(0, 0); }, []);
  return (
    <main className="bg-whi text-dar">
      <Header />
      <Projects />
    </main>
  );
}
