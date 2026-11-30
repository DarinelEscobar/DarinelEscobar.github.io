import { lazy, Suspense } from "react";
import { useLocation, useNavigate, useSearchParams } from "react-router-dom";
import { useProjectsContent } from "@/lib/portfolioContent";

const DetailsProjects = lazy(() => import("../DetailsProjects/DetailsProjects"));

export default function ProjectCaseDialog() {
  const [params, setParams] = useSearchParams();
  const location = useLocation();
  const navigate = useNavigate();
  const projects = useProjectsContent();
  const selected = projects.findIndex(project => project.name === params.get("case"));
  if (selected < 0) return null;

  function close() {
    if (location.state?.openedCase) {
      navigate(-1);
    } else {
      const next = new URLSearchParams(params);
      next.delete("case");
      setParams(next, { replace: true });
    }
  }

  return (
    <Suspense fallback={null}>
      <DetailsProjects projects={projects} projectIndex={selected} onClose={close} />
    </Suspense>
  );
}
