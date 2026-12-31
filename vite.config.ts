import { defineConfig, type Plugin } from "vite";
import { existsSync, readFileSync } from "node:fs";
import react from "@vitejs/plugin-react";
import { resolve } from "node:path";

type Project = { media?: { url: string; type: string; poster?: string }[] };

function projectImages(): Plugin {
  const covers: Record<string, number[]> = {};
  const raster = /\.(webp|png|jpe?g)$/i;
  const readData = (name: string) =>
    JSON.parse(readFileSync(resolve(__dirname, "data", name), "utf8"));

  return {
    name: "project-images",
    apply: "build",
    async config() {
      const { default: sharp } = await import("sharp");
      const projects: Project[] = [
        ...readData("experience.json").experience.projects,
        ...readData("projects.json").projects.personal_projects,
      ];
      for (const { media } of projects) {
        const first = media?.[0];
        const path = first?.type === "video" ? first.poster : first?.url;
        if (!path || !raster.test(path)) continue;
        const file = "/src/" + path.replace(/^(?:@\/|\.\/|\/)?(?:src\/)?/, "");
        const source = resolve(__dirname, "." + file);
        if (!existsSync(source)) continue;
        const { width } = await sharp(source).metadata();
        // The original is the last candidate. Never upscale a smaller screenshot.
        covers[file] = [...[480, 800, 1120].filter(size => size < width), width];
      }
      return { define: { "import.meta.env.PROJECT_COVERS": JSON.stringify(covers) } };
    },
    async generateBundle(_, bundle) {
      const { default: sharp } = await import("sharp");
      for (const asset of Object.values(bundle)) {
        if (asset.type !== "asset" || !raster.test(asset.fileName)) continue;
        const files = asset.originalFileNames.filter(file => file.startsWith("src/assets/images/"));
        if (!files.length) continue;
        const cover = files.map(file => covers["/" + file]).find(Boolean);
        const widths = [160, ...(cover?.slice(0, -1) ?? [])];
        // Preserve Vite's original hash and the aspect ratio used by the gallery.
        await Promise.all(widths.map(async width => {
          const source = await sharp(asset.source)
            .resize({ width, withoutEnlargement: true })
            .webp({ quality: width === 160 ? 74 : 82 })
            .toBuffer();
          this.emitFile({ type: "asset", fileName: asset.fileName + "." + width + ".webp", source });
        }));
      }
    },
  };
}

export default defineConfig({
  base: "",
  plugins: [react(), projectImages()],
  resolve: {
    alias: {
      "@": resolve(__dirname, "./src"),
      "@data": resolve(__dirname, "./data"),
      "~assets": resolve(__dirname, "./src/assets")
    },
  },
  build: {
    outDir: "dist",
    sourcemap: false,
    assetsInlineLimit: 0
  },
  assetsInclude: ['**/*.png', '**/*.jpg', '**/*.jpeg','**/*.svg']
});
