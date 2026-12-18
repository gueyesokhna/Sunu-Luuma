import { useEffect } from "react";
import { Link, Outlet, Route, Routes, useLocation, useNavigationType } from "react-router";
import { ActiviteProvider } from "./ActiviteContext.jsx";
import { useCompte } from "./CompteContext.jsx";
import Entete from "./components/Entete.jsx";
import EspaceVendeur from "./components/EspaceVendeur.jsx";
import PiedDePage from "./components/PiedDePage.jsx";
import Protege from "./components/Protege.jsx";
import Accueil from "./pages/Accueil.jsx";
import Bientot from "./pages/Bientot.jsx";
import Categories from "./pages/Categories.jsx";
import Commande from "./pages/Commande.jsx";
import Confirmation from "./pages/Confirmation.jsx";
import Connexion from "./pages/Connexion.jsx";
import Inscription from "./pages/Inscription.jsx";
import MesCommandes from "./pages/MesCommandes.jsx";
import MonCompte from "./pages/MonCompte.jsx";
import Paiement from "./pages/Paiement.jsx";
import PaiementEchoue from "./pages/PaiementEchoue.jsx";
import PaiementEnCours from "./pages/PaiementEnCours.jsx";
import Panier from "./pages/Panier.jsx";
import Produit from "./pages/Produit.jsx";
import Rayon from "./pages/Rayon.jsx";
import RechercheProduits from "./pages/RechercheProduits.jsx";
import Suivi from "./pages/Suivi.jsx";
import ConnexionVendeur from "./pages/vendeur/ConnexionVendeur.jsx";
import CreationBoutique from "./pages/vendeur/CreationBoutique.jsx";
import DevenirVendeur from "./pages/vendeur/DevenirVendeur.jsx";
import InscriptionVendeur from "./pages/vendeur/InscriptionVendeur.jsx";
import CommandesVendeur from "./pages/vendeur/CommandesVendeur.jsx";
import DetailCommande from "./pages/vendeur/DetailCommande.jsx";
import FormulaireProduit from "./pages/vendeur/FormulaireProduit.jsx";
import MesProduits from "./pages/vendeur/MesProduits.jsx";
import MesVentes from "./pages/vendeur/MesVentes.jsx";
import PreparerCommande from "./pages/vendeur/PreparerCommande.jsx";
import ProduitPublie from "./pages/vendeur/ProduitPublie.jsx";
import ProfilVendeur from "./pages/vendeur/ProfilVendeur.jsx";
import SuiviVendeur from "./pages/vendeur/SuiviVendeur.jsx";
import TableauDeBord from "./pages/vendeur/TableauDeBord.jsx";
import VerificationVendeur from "./pages/vendeur/VerificationVendeur.jsx";
import { useVendeur } from "./VendeurContext.jsx";

/** En-tête et pied de page du site. `vendeur` : pied de page des futurs vendeurs. */
function Site({ vendeur }) {
  return (
    <div className="page">
      <Entete />
      <main><Outlet /></main>
      <PiedDePage vendeur={vendeur} />
    </div>
  );
}

export default function App() {
  const { pathname } = useLocation();
  const navigation = useNavigationType();
  const { compte } = useCompte();
  const { vendeur } = useVendeur();

  // Nouvelle page : on part du haut. Retour arrière (POP) : le navigateur remet la position.
  useEffect(() => {
    if (navigation !== "POP") window.scrollTo(0, 0);
  }, [pathname, navigation]);

  return (
    <Routes>
      <Route element={<Site />}>
        <Route path="/" element={<Accueil />} />
        <Route path="/categories" element={<Categories />} />
        <Route path="/categories/:id" element={<Rayon />} />
        <Route path="/recherche" element={<RechercheProduits />} />
        <Route path="/produits/:id" element={<Produit />} />
        <Route path="/panier" element={<Panier />} />
        <Route path="/connexion" element={<Connexion />} />
        <Route path="/inscription" element={<Inscription />} />
        <Route element={<Protege autorise={Boolean(compte)} connexion="/connexion" />}>
          <Route path="/commande" element={<Commande />} />
          <Route path="/commande/paiement" element={<Paiement />} />
          <Route path="/commande/paiement-en-cours" element={<PaiementEnCours />} />
          <Route path="/commande/paiement-echoue" element={<PaiementEchoue />} />
          <Route path="/commande/confirmation/:numero" element={<Confirmation />} />
          <Route path="/commandes" element={<MesCommandes />} />
          <Route path="/commandes/:numero" element={<Suivi />} />
          <Route path="/compte" element={<MonCompte />} />
        </Route>
        {/* Ajouter ici une route par écran acheteur intégré. */}
        <Route path="*" element={<Bientot />} />
      </Route>

      <Route element={<Site vendeur />}>
        <Route path="/devenir-vendeur" element={<DevenirVendeur />} />
        <Route path="/vendeur/connexion" element={<ConnexionVendeur />} />
        <Route path="/vendeur/inscription" element={<InscriptionVendeur />} />
        <Route path="/vendeur/verification" element={<VerificationVendeur />} />
        <Route element={<Protege autorise={Boolean(vendeur)} connexion="/vendeur/connexion" />}>
          <Route path="/vendeur/creation/profil" element={<ProfilVendeur />} />
          <Route path="/vendeur/creation/boutique" element={<CreationBoutique />} />
        </Route>
      </Route>

      <Route element={<Protege autorise={Boolean(vendeur)} connexion="/vendeur/connexion" />}>
        <Route path="/vendeur" element={<ActiviteProvider><EspaceVendeur /></ActiviteProvider>}>
          <Route index element={<TableauDeBord />} />
          <Route path="produits" element={<MesProduits />} />
          <Route path="produits/nouveau" element={<FormulaireProduit />} />
          <Route path="produits/:id" element={<FormulaireProduit />} />
          <Route path="produits/:id/publie" element={<ProduitPublie />} />
          <Route path="commandes" element={<CommandesVendeur />} />
          <Route path="commandes/:numero" element={<DetailCommande />} />
          <Route path="commandes/:numero/preparation" element={<PreparerCommande />} />
          <Route path="commandes/:numero/suivi" element={<SuiviVendeur />} />
          <Route path="ventes" element={<MesVentes />} />
          {/* Ajouter ici une route par écran vendeur intégré. */}
          <Route
            path="*"
            element={(
              <Bientot texte="Nous y travaillons. En attendant, retrouvez votre activité sur le tableau de bord.">
                <Link className="bouton" to="/vendeur">Retour au tableau de bord</Link>
              </Bientot>
            )}
          />
        </Route>
      </Route>
    </Routes>
  );
}
