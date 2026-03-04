import "./app.css";
import { createBrowserRouter, RouterProvider } from "react-router";
import { routes } from "./core/registry/router.registry";

const router = createBrowserRouter(routes);

export function App() {
  return <RouterProvider router={router} />;
}
