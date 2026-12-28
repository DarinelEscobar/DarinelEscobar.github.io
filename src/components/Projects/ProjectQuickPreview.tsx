import { useState } from "react";
import { ImageOff } from "lucide-react";
import type { ProjectData } from "@/content/portfolio/types";
import { getAssetImage } from "@/lib/assetImages";
import { useUiCopy } from "@/lib/portfolioContent";

interface ProjectQuickPreviewProps {
  project: ProjectData;
  loading: "eager" | "lazy";
}

export default function ProjectQuickPreview({ project, loading }: ProjectQuickPreviewProps) {
  const [failed, setFailed] = useState(false);
  const { projects } = useUiCopy();
  const cover = project.media[0];
  const src = cover?.type === "video" ? cover.poster : cover?.url;
  const image = src && getAssetImage(src);

  return (
    <div className="project-cover">
      {image && !failed ? (
        <img
          src={image}
          alt={cover.description || project.name}
          loading={loading}
          decoding="async"
          onError={() => setFailed(true)}
        />
      ) : (
        <span><ImageOff aria-hidden="true" /> {projects.noImageAvailableLabel}</span>
      )}
    </div>
  );
}
