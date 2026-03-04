import type { ComponentType } from "preact";
import { createElement, lazy, Suspense } from "preact/compat";
import { isValidElementType } from "react-is";

const modules = import.meta.glob("/src/pages/**/*Page.tsx", {
  eager: false,
});

type RouteNode = {
  path: string;
  element?: React.ReactNode;
  children?: RouteNode[];
};

function insertRoute(
  root: RouteNode,
  segments: string[],
  element: React.ReactNode,
) {
  let currentLevel = root.children!;

  if (segments.length === 0) {
    root.element = element;
    return;
  }

  segments.forEach((segment, index) => {
    let existing = currentLevel.find((r) => r.path === segment);

    if (!existing) {
      existing = { path: segment, children: [] };
      currentLevel.push(existing);
    }

    if (index === segments.length - 1) {
      existing.element = element;
    }

    currentLevel = existing.children!;
  });
}

const routes: RouteNode[] = [];

const rootRoute: RouteNode = {
  path: "/",
  children: [],
};

routes.push(rootRoute);

for (const [key, module] of Object.entries(modules)) {
  const Component: ComponentType = lazy(async () => {
    const data = await module();
    for (const metadata of Object.values(data as object)) {
      if (isValidElementType(metadata)) {
        return metadata;
      }
    }
    return null;
  }) as ComponentType;

  const cleanPath = key.replace("/src/pages/", "").replace(/\w+Page\.tsx$/, "");

  const segments = cleanPath === "" ? [] : cleanPath.split("/");

  insertRoute(
    rootRoute,
    segments,
    createElement(
      Suspense,
      { fallback: "loading" },
      createElement(Component, {}),
    ),
  );
}

export { routes };
