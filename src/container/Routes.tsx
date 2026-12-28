import { Routes, Route, useLocation, useNavigationType } from "react-router-dom";
import { useLayoutEffect } from "react";
import Header from "@/components/Header/Header";
import Footer from "@/components/Footer/Footer";
import HomePage from "@/pages/Home/HomePage";
import Contact from "@/pages/Contact/Contact";
import Project from "@/pages/Project/Project";

export default function AppRoutes() {
  const location = useLocation();
  const navigation = useNavigationType();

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
