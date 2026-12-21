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
import "./boutique.css";
import "./compte.css";
import "./remise.css";
import "./admin.css";

// Les photos des produits sont passées de .png à .jpg : on corrige les commandes et produits déjà
// enregistrés dans ce navigateur. À retirer quand les données viendront du serveur.
for (const cle of Object.keys(localStorage)) {
  const valeur = localStorage.getItem(cle);
  const corrigee = valeur.replace(/(\/assets\/images\/produit-[a-z-]+)\.png/g, "$1.jpg");
  if (corrigee !== valeur) localStorage.setItem(cle, corrigee);
}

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
