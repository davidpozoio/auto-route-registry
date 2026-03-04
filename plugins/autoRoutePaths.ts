import type { Plugin } from "vite";
import fg from "fast-glob";
import path from "node:path";
import fs from "node:fs/promises";

const PAGES_GLOB = "src/pages/**/*Page.tsx";
const OUTPUT_FILE = "src/core/types/routePaths.ts";

async function generateRoutes() {
  const files = await fg(PAGES_GLOB);

  const routeMap: Record<string, string> = {};

  for (const file of files) {
    const normalized = file.replace(/\\/g, "/");

    const fileName = path.basename(normalized);
    const componentName = fileName.replace(/Page\.tsx$/, "");

    const cleanPath = normalized
      .replace("src/pages/", "")
      .replace(/Page\.tsx$/, "");

    const segments = cleanPath === "" ? [] : cleanPath.split("/").slice(0, -1);

    const urlPath = "/" + segments.map((s) => s.toLowerCase()).join("/");

    routeMap[componentName] = urlPath || "/";
  }

  const content = `
export const routePaths = ${JSON.stringify(routeMap, null, 2)} as const;
`;

  await fs.mkdir("src/core/types", { recursive: true });
  await fs.writeFile(OUTPUT_FILE, content, "utf-8");
}

export function fileRoutesPlugin(): Plugin {
  return {
    name: "vite-plugin-file-routes",

    async buildStart() {
      console.log("Generating route paths...");
      await generateRoutes();
    },

    configureServer(server) {
      const regenerate = async (file: string) => {
        if (file.includes("src/pages")) {
          console.log("Generating route paths...");
          await generateRoutes();
        }
      };

      server.watcher.on("add", regenerate);
      server.watcher.on("unlink", regenerate);
      server.watcher.on("addDir", regenerate);
      server.watcher.on("unlinkDir", regenerate);
    },
  };
}
