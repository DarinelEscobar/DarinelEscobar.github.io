import type { ProjectData, ProjectSource } from "@/content/portfolio/types";

export type CatalogView = "list" | "grid";
export type ProjectsLayoutMode = "section" | "page";
export type ProjectsSourceFilterMode = "all" | ProjectSource;

export function getProjectYear(project: ProjectData): string {
  const dateCandidate = project.end_date ?? project.start_date;

  if (!dateCandidate) {
    return "----";
  }

  return dateCandidate.slice(0, 4);
}

export function getQuickSummary(project: ProjectData): string {
  return project.quick_view?.summary ?? project.description;
}

export function getQuickStackHighlights(project: ProjectData): string[] {
  return project.quick_view?.stack_highlights ?? [];
}

export function filterProjectsBySource(
  projects: ProjectData[],
  filterMode: ProjectsSourceFilterMode
): ProjectData[] {
  if (filterMode === "all") {
    return projects;
  }

  return projects.filter((project) => project.source === filterMode);
}

export function groupProjectsByYear(projects: ProjectData[]) {
  const groupedProjects = new Map<string, ProjectData[]>();

  projects.forEach((project) => {
    const year = getProjectYear(project);
    const yearProjects = groupedProjects.get(year) ?? [];

    yearProjects.push(project);
    groupedProjects.set(year, yearProjects);
  });

  return Array.from(groupedProjects.entries()).sort(([yearA], [yearB]) => yearB.localeCompare(yearA));
}

export function selectFeaturedProjects(projects: ProjectData[], ids: string[]): ProjectData[] {
  const byId = new Map(projects.map(project => [project.id, project]));
  return ids.flatMap(id => byId.get(id) ?? []);
}
