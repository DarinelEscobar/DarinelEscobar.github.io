import React, { useCallback, useEffect, useRef, useState } from "react";
import { X } from "lucide-react";
import type { ProjectData } from "@/content/portfolio/types";
import HeroSection from "./HeroSection";
import ProjectDetails from "./ProjectDetails";
import TechnicalSidebar from "./TechnicalSidebar";
import MediaGallery from "./MediaGallery";
import ScrollIndicator from "./ScrollIndicator";
import { usePortfolioContent } from "@/lib/portfolioContent";

interface DetailsProjectsProps {
  projects: ProjectData[];
  projectIndex: number;
  onClose: () => void;
}

const DetailsProjects: React.FC<DetailsProjectsProps> = ({
  projects,
  projectIndex,
  onClose,
}) => {
  const dialogRef = useRef<HTMLDialogElement | null>(null);
  const scrollContainerRef = useRef<HTMLDivElement | null>(null);
  const contentRef = useRef<HTMLDivElement | null>(null);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [showScrollHint, setShowScrollHint] = useState(false);
  const { language } = usePortfolioContent();

  useEffect(() => {
    const dialog = dialogRef.current;
    dialog?.showModal();
    return () => dialog?.close();
  }, []);

  const updateScrollHint = useCallback(() => {
    const container = scrollContainerRef.current;
    if (!container) return;

    const overflowDistance = container.scrollHeight - container.clientHeight;
    const hasOverflow = overflowDistance > 32;
    const hasMoreBelow = overflowDistance - container.scrollTop > 32;
    const shouldShowHint = hasOverflow && container.scrollTop < 220 && hasMoreBelow;

    setShowScrollHint((previousValue) =>
      previousValue === shouldShowHint ? previousValue : shouldShowHint
    );
  }, []);

  const handleScrollHintClick = () => {
    const container = scrollContainerRef.current;
    if (!container) return;

    container.scrollTo({
      top: Math.min(
        container.scrollTop + Math.max(container.clientHeight * 0.65, 320),
        container.scrollHeight
      ),
      behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth",
    });
  };

  useEffect(() => {
    const container = scrollContainerRef.current;
    const content = contentRef.current;
    if (!container) return;

    updateScrollHint();

    const handleScroll = () => updateScrollHint();
    const frameId = window.requestAnimationFrame(updateScrollHint);
    const resizeObserver =
      typeof ResizeObserver !== "undefined"
        ? new ResizeObserver(() => updateScrollHint())
        : null;

    container.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("resize", updateScrollHint);
    resizeObserver?.observe(container);

    if (content) {
      resizeObserver?.observe(content);
    }

    return () => {
      window.cancelAnimationFrame(frameId);
      container.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", updateScrollHint);
      resizeObserver?.disconnect();
    };
  }, [projectIndex, updateScrollHint]);

  useEffect(() => {
    setCurrentImageIndex(0);
  }, [projectIndex]);

  if (projectIndex < 0 || projectIndex >= projects.length) {
    return null;
  }

  const project = projects[projectIndex];

  return (
    <dialog
      ref={dialogRef}
      className="fixed inset-0 z-50 m-0 h-dvh max-h-none w-screen max-w-none overflow-hidden border-0 bg-[var(--paper)] p-0 text-[var(--ink)]"
      aria-label={`${language === "es" ? "Proyecto" : "Project"}: ${project.name}`}
      onCancel={(event) => {
        event.preventDefault();
        onClose();
      }}
    >
      <div ref={scrollContainerRef} className="h-full w-full overflow-y-auto overscroll-contain">
        <button
          type="button"
          autoFocus
          onClick={onClose}
          aria-label={language === "es" ? "Cerrar detalle del proyecto" : "Close project details"}
          className="fixed right-4 top-4 z-50 grid h-11 w-11 place-items-center rounded-full border border-[var(--rule)] bg-[var(--paper)] transition-colors hover:border-[var(--accent-ink)] hover:text-[var(--accent-ink)]"
        >
          <X aria-hidden="true" size={20} />
        </button>

        <div ref={contentRef}>
          <HeroSection project={project} />

          <div className="shell grid gap-10 py-10 sm:py-16 lg:grid-cols-[minmax(0,2fr)_minmax(0,1fr)] lg:gap-16 lg:py-20">
            <ProjectDetails project={project} />
            <TechnicalSidebar project={project} />
          </div>

          {project.media.length > 0 && (
            <MediaGallery
              media={project.media}
              currentImageIndex={currentImageIndex}
              setCurrentImageIndex={setCurrentImageIndex}
            />
          )}
        </div>

        {showScrollHint && (
          <ScrollIndicator
            text={language === "es" ? "Desplazar para continuar" : "Scroll to continue"}
            onClick={handleScrollHintClick}
          />
        )}
      </div>
    </dialog>
  );
};

export default DetailsProjects;
