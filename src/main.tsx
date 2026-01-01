import React from "react";
import ReactDOM from "react-dom/client";
import "./assets/css/index.css"
import { RouterProvider } from "react-router";
import route from "./routes";

ReactDOM.createRoot(document.getElementById("root") as HTMLElement).render(
  <React.StrictMode>
    <RouterProvider router={route} />
  </React.StrictMode>,
);
