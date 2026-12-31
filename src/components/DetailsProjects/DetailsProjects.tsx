import React, { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import { X } from "lucide-react";
import type { ProjectData } from "@/content/portfolio/types";
import useReveal from "@/hooks/useReveal";
import "./details.css";
import CopyProjectLink from "./CopyProjectLink";
import LanguageToggle from "../Header/LanguageToggle";
import useLanguage from "@/hooks/useLanguage";
import HeroSection from "./HeroSection";
import ProjectDetails from "./ProjectDetails";
import TechnicalSidebar from "./TechnicalSidebar";
import ScrollIndicator from "./ScrollIndicator";
import { useUiCopy } from "@/lib/portfolioContent";

interface DetailsProjectsProps {
  project: ProjectData;
  onClose: () => void;
}

const DetailsProjects: React.FC<DetailsProjectsProps> = ({
  project,
  onClose,
}) => {
  const closing = useRef(false);
  const closeRef = useRef<HTMLButtonElement>(null);
  const dialogRef = useRef<HTMLDialogElement | null>(null);
  const scrollContainerRef = useRef<HTMLDivElement | null>(null);
  const contentRef = useRef<HTMLDivElement | null>(null);
  const [showScrollHint, setShowScrollHint] = useState(false);
  const { language, setLanguage } = useLanguage();
  const { header } = useUiCopy();

  useLayoutEffect(() => {
    const dialog = dialogRef.current;
    dialog?.showModal();
    closeRef.current?.focus({ preventScroll: true });
    return () => dialog?.close();
  }, []);

  const bodyRef = useReveal<HTMLDivElement>();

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
  }, [updateScrollHint]);

  function dismiss() {
    if (closing.current) return;
    closing.current = true;
    const dialog = dialogRef.current;
    if (!dialog?.animate || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      onClose();
      return;
    }
    const fade = dialog.animate(
      [{ opacity: 1 }, { opacity: 0, transform: "translateY(8px)" }],
      { duration: 160, easing: "ease-in", fill: "forwards" }
    );
    const finish = () => { if (dialog.open) onClose(); };
    fade.finished.then(finish, finish);
  }

  return (
    <dialog
      ref={dialogRef}
      className="project-sheet fixed inset-0 z-50 m-0 h-dvh max-h-none w-screen max-w-none overflow-hidden border-0 bg-[var(--paper)] p-0 text-[var(--ink)]"
      aria-label={`${language === "es" ? "Proyecto" : "Project"}: ${project.name}`}
      onCancel={(event) => {
        if (event.target !== event.currentTarget) return;
        event.preventDefault();
        dismiss();
      }}
    >
      <div ref={scrollContainerRef} className="h-full w-full overflow-y-auto overscroll-contain scroll-pt-16">
        <div className="sticky top-0 z-10 bg-[var(--paper)]">
          <div className="shell project-toolbar">
            <CopyProjectLink />
            <LanguageToggle language={language} setLanguage={setLanguage} tooltipLabel={header.languageLabel} />
            <button
              type="button"
              ref={closeRef}
              onClick={dismiss}
              aria-label={language === "es" ? "Cerrar detalle del proyecto" : "Close project details"}
              className="header-icon"
            >
              <X aria-hidden="true" size={20} />
            </button>
          </div>
        </div>

        <div ref={contentRef}>
          <HeroSection project={project} />

          <div ref={bodyRef} className="shell case-body">
            <ProjectDetails project={project} />
            <TechnicalSidebar project={project} />
          </div>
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
