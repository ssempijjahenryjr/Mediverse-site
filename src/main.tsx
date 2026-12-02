import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import App from "./App";
import { SiteProvider } from "./store";
import "./styles.css";
createRoot(document.getElementById("root") as HTMLElement).render(
  <StrictMode><BrowserRouter><SiteProvider><App /></SiteProvider></BrowserRouter></StrictMode>
);
