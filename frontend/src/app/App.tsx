import { RouterProvider } from "react-router-dom";
import { router } from "@app/router/Router";

export function App() {
  return <RouterProvider router={router} />;
}
