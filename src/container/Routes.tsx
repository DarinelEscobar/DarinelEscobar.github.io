import { Routes, Route, useLocation, useNavigationType } from "react-router-dom";
import { useEffect, useLayoutEffect } from "react";
import { usePortfolioContent } from "@/lib/portfolioContent";
import Header from "@/components/Header/Header";
import Footer from "@/components/Footer/Footer";
import HomePage from "@/pages/Home/HomePage";
import Contact from "@/pages/Contact/Contact";
import Project from "@/pages/Project/Project";

export default function AppRoutes() {
  const location = useLocation();
  const navigation = useNavigationType();
  const { resume: { personal_info: info }, ui } = usePortfolioContent();

  useEffect(() => {
    const page = ui.header.navigationLinks.find(link => link.to === location.pathname);
    const title = location.pathname === "/" ? info.rol : page?.label;
    document.title = info.short_name + " — " + (title ?? info.rol);
    document.querySelector('meta[name="description"]')?.setAttribute("content", ui.home.intro);
  }, [info, ui, location.pathname]);

  useLayoutEffect(() => {
    if (navigation !== "POP") window.scrollTo(0, 0);
  }, [location.key, navigation]);

  return (
    <>
      <Header />
      <main id="main-container" key={location.pathname} className="page-content">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/Contact" element={<Contact />} />
          <Route path="/Project" element={<Project />} />
        </Routes>
      </main>
      <Footer />
    </>
  );
}
