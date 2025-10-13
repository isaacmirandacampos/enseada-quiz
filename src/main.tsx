import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.tsx";
import AppSobrecarga from "./AppSobrecarga.tsx";

// Roteamento simples baseado no pathname
const pathname = window.location.pathname;
const AppToRender = pathname === "/sobrecarga" ? AppSobrecarga : App;

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <AppToRender />
  </StrictMode>,
);
