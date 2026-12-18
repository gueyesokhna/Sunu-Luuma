import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router";
import App from "./App.jsx";
import { CompteProvider } from "./CompteContext.jsx";
import { AchatsProvider } from "./AchatsContext.jsx";
import { VendeurProvider } from "./VendeurContext.jsx";
import "./style.css";
import "./responsive.css";
import "./vendeur.css";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <BrowserRouter>
      <CompteProvider>
        <VendeurProvider>
          <AchatsProvider>
            <App />
          </AchatsProvider>
        </VendeurProvider>
      </CompteProvider>
    </BrowserRouter>
  </StrictMode>,
);
