import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import { App } from "./App";
import { AuthProvider } from "@/core/auth/AuthContext";
import { QueryProvider } from "@/core/query";
import { Toaster } from "@/shared/components/ui/sonner";
import "./styles.css";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <AuthProvider>
      <QueryProvider>
        <BrowserRouter>
          <App />
          <Toaster richColors closeButton position="top-center" />
        </BrowserRouter>
      </QueryProvider>
    </AuthProvider>
  </StrictMode>,
);
