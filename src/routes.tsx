import { createBrowserRouter } from "react-router";

export const routes = createBrowserRouter([
  {
    path: "/",
    lazy: () =>
      import("./pages/home/page").then((module) => ({
        Component: module.default,
      })),
  },
  {
    path: "/saved-properties",
    lazy: () =>
      import("./pages/saved-properties/page").then((module) => ({
        Component: module.default,
      })),
  },
]);
