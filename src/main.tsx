import React from "react";
import ReactDOM from "react-dom/client";
import { App } from "@/App";
import "./index.css";
import { StoreProvider } from "@/store/StoreContext";
import { ToastProvider } from "@/components/ui/Toast";

ReactDOM.createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <StoreProvider>
      <ToastProvider>
        <App />
      </ToastProvider>
    </StoreProvider>
  </React.StrictMode>
);
