import { createBrowserRouter, Navigate } from "react-router-dom";
import Register from "./pages/Register";

export const router = createBrowserRouter([
  {
    path: "/",
    element: <Navigate to="/register" />,
  },
  {
    path: "/register",
    element: <Register />,
  },
]);
