import { lazy, Suspense, useEffect, useLayoutEffect, useRef } from "react";
import { Navigate, Route, Routes, useLocation, useMatch, useNavigate, useNavigationType } from "react-router-dom";
import { usePortfolioContent } from "@/lib/portfolioContent";
import Header from "@/components/Header/Header";
import Footer from "@/components/Footer/Footer";
import HomePage from "@/pages/Home/HomePage";
import Contact from "@/pages/Contact/Contact";
import Project from "@/pages/Project/Project";

const DetailsProjects = lazy(() => import("../components/DetailsProjects/DetailsProjects"));

export default function AppRoutes() {
  const location = useLocation();
  const navigate = useNavigate();
  const navigation = useNavigationType();
  const { projects, resume: { personal_info: info }, ui } = usePortfolioContent();
  const main = useRef<HTMLElement>(null);
  const projectId = useMatch("/Project/:id")?.params.id;
  const project = projects.find(item => item.id === projectId);

  // Keep the originating page mounted. Shared links have no background entry.
  const background = location.state?.background as { pathname: string; search: string } | undefined;
  const page = projectId ? background ?? { pathname: "/Project" } : location;
  const previous = useRef({ pathname: page.pathname, projectId, background });

  useEffect(() => {
    const link = ui.header.navigationLinks.find(link => link.to === page.pathname);
    const title = page.pathname === "/" ? info.rol : link?.label;
    document.title = project ? project.name + " — " + info.short_name : info.short_name + " — " + (title ?? info.rol);
    document.querySelector('meta[name="description"]')?.setAttribute("content", project?.description ?? ui.home.intro);
  }, [info, ui, page.pathname, project]);

  useLayoutEffect(() => {
    const last = previous.current;
    previous.current = { pathname: page.pathname, projectId, background };
    if (projectId) return;

    if (last.projectId && last.pathname === page.pathname) {
      const opener = document.getElementById("project-" + last.projectId);
      if (opener) {
        opener.focus({ preventScroll: true });
        const card = opener.closest("article");
        const rect = card?.getBoundingClientRect();
        if (rect && (!last.background || rect.bottom <= 0 || rect.top >= window.innerHeight)) {
          card?.scrollIntoView({ block: "center" });
        }
        return;
      }
    }
    if (last.pathname !== page.pathname || navigation === "PUSH") {
      if (navigation !== "POP") window.scrollTo(0, 0);
      main.current?.focus({ preventScroll: true });
    }
  }, [page.pathname, projectId, navigation, location.key, background]);

  if (projectId && !project) return <Navigate replace to="/Project" />;

  return (
    <>
      <button className="skip-link" type="button" onClick={() => {
        main.current?.focus({ preventScroll: true });
        window.scrollTo(0, 0);
      }}>{ui.header.skipLabel}</button>
      <Header />
      <main id="main-container" ref={main} tabIndex={-1} key={page.pathname} className="page-content">
        <Routes location={page}>
          <Route path="/" element={<HomePage />} />
          <Route path="/Contact" element={<Contact />} />
          <Route path="/Project" element={<Project />} />
          <Route path="*" element={<Navigate replace to="/" />} />
        </Routes>
      </main>
      <Footer />
      <Suspense fallback={
        <div role="status" className="fixed inset-0 z-50 grid place-items-center bg-[var(--paper)]">
          <span className="section-title">{project?.name}</span>
        </div>
      }>
        {project && (
          <DetailsProjects
            key={project.id}
            project={project}
            onClose={() => background ? navigate(-1) : navigate("/Project", { replace: true })}
          />
        )}
      </Suspense>
    </>
  );
}
