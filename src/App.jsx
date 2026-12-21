import { useEffect } from "react";
import { Link, Outlet, Route, Routes, useLocation, useNavigationType } from "react-router";
import { ActiviteProvider } from "./ActiviteContext.jsx";
import { AdminProvider } from "./AdminContext.jsx";
import CadreAdmin from "./components/CadreAdmin.jsx";
import EspaceAdmin from "./components/EspaceAdmin.jsx";
import { useCompte } from "./CompteContext.jsx";
import Entete from "./components/Entete.jsx";
import EspaceVendeur from "./components/EspaceVendeur.jsx";
import PiedDePage from "./components/PiedDePage.jsx";
import Protege from "./components/Protege.jsx";
import CommandesAdmin from "./pages/admin/CommandesAdmin.jsx";
import { CodeReinitialisationAdmin, MotDePasseModifieAdmin, MotDePasseOublieAdmin, NouveauMotDePasseAdmin } from "./pages/admin/ReinitialisationAdmin.jsx";
import BoutiqueAdmin from "./pages/admin/BoutiqueAdmin.jsx";
import ConnexionAdmin from "./pages/admin/ConnexionAdmin.jsx";
import DetailCommandeAdmin from "./pages/admin/DetailCommandeAdmin.jsx";
import DossierVendeuseAdmin from "./pages/admin/DossierVendeuseAdmin.jsx";
import ProduitsAdmin from "./pages/admin/ProduitsAdmin.jsx";
import QuestionsAdmin from "./pages/admin/QuestionsAdmin.jsx";
import PaiementsAdmin from "./pages/admin/PaiementsAdmin.jsx";
import SupportAdmin from "./pages/admin/SupportAdmin.jsx";
import ParametresAdmin from "./pages/admin/ParametresAdmin.jsx";
import NotificationsAdmin from "./pages/admin/NotificationsAdmin.jsx";
import RetoursAdmin from "./pages/admin/RetoursAdmin.jsx";
import TableauDeBordAdmin from "./pages/admin/TableauDeBordAdmin.jsx";
import VendeusesAdmin from "./pages/admin/VendeusesAdmin.jsx";
import VerificationAdmin from "./pages/admin/VerificationAdmin.jsx";
import Accueil from "./pages/Accueil.jsx";
import Aide from "./pages/Aide.jsx";
import Bientot from "./pages/Bientot.jsx";
import Boutique from "./pages/Boutique.jsx";
import Boutiques from "./pages/Boutiques.jsx";
import Categories from "./pages/Categories.jsx";
import CodeRemise from "./pages/CodeRemise.jsx";
import Commande from "./pages/Commande.jsx";
import CommandeLivree from "./pages/CommandeLivree.jsx";
import SaisieRemise from "./pages/SaisieRemise.jsx";
import ScanSimulation from "./pages/ScanSimulation.jsx";
import Confirmation from "./pages/Confirmation.jsx";
import Connexion from "./pages/Connexion.jsx";
import Inscription from "./pages/Inscription.jsx";
import EspaceLivreur from "./pages/livreur/EspaceLivreur.jsx";
import MesLivraisons from "./pages/livreur/MesLivraisons.jsx";
import RemiseConfirmee from "./pages/livreur/RemiseConfirmee.jsx";
import SaisirCode from "./pages/livreur/SaisirCode.jsx";
import ScannerCode from "./pages/livreur/ScannerCode.jsx";
import MesCommandes from "./pages/MesCommandes.jsx";
import MesAdresses from "./pages/MesAdresses.jsx";
import MesFavoris from "./pages/MesFavoris.jsx";
import MonCompte from "./pages/MonCompte.jsx";
import MonProfil from "./pages/MonProfil.jsx";
import CodeReinitialisation from "./pages/motdepasse/CodeReinitialisation.jsx";
import MotDePasseOublie from "./pages/motdepasse/MotDePasseOublie.jsx";
import NouveauMotDePasse from "./pages/motdepasse/NouveauMotDePasse.jsx";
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
import MaBoutique from "./pages/vendeur/MaBoutique.jsx";
import MesProduits from "./pages/vendeur/MesProduits.jsx";
import NotificationsVendeur from "./pages/vendeur/NotificationsVendeur.jsx";
import MesVentes from "./pages/vendeur/MesVentes.jsx";
import Parametres from "./pages/vendeur/Parametres.jsx";
import PreparerCommande from "./pages/vendeur/PreparerCommande.jsx";
import ProduitPublie from "./pages/vendeur/ProduitPublie.jsx";
import ProfilVendeur from "./pages/vendeur/ProfilVendeur.jsx";
import SuiviVendeur from "./pages/vendeur/SuiviVendeur.jsx";
import TableauDeBord from "./pages/vendeur/TableauDeBord.jsx";
import VerificationVendeur from "./pages/vendeur/VerificationVendeur.jsx";
import { useVendeur } from "./VendeurContext.jsx";

// Paiement, confirmations, connexion et inscription : pas de pied de page, pour ne pas distraire.
const SANS_PIED = new RegExp([
  /^\/commande(\/|$)/,
  /^\/commandes\/[^/]+\/livree$/,
  /^(\/vendeur)?\/(connexion|inscription|verification|mot-de-passe-oublie)(\/|$)/,
].map((motif) => motif.source).join("|"));

/** En-tête et pied de page du site. `vendeur` : pied de page des futurs vendeurs. */
function Site({ vendeur }) {
  const { pathname } = useLocation();
  return (
    <div className="page">
      <Entete />
      <main><Outlet /></main>
      {!SANS_PIED.test(pathname) && <PiedDePage vendeur={vendeur} />}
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
        <Route path="/produits" element={<Rayon tous />} />
        <Route path="/produits/:id" element={<Produit />} />
        <Route path="/aide" element={<Aide />} />
        <Route path="/boutiques" element={<Boutiques />} />
        <Route path="/boutiques/:id" element={<Boutique />} />
        <Route path="/panier" element={<Panier />} />
        <Route path="/connexion" element={<Connexion />} />
        <Route path="/inscription" element={<Inscription />} />
        <Route path="/mot-de-passe-oublie" element={<MotDePasseOublie />} />
        <Route path="/mot-de-passe-oublie/code" element={<CodeReinitialisation />} />
        <Route path="/mot-de-passe-oublie/nouveau" element={<NouveauMotDePasse />} />
        <Route path="/favoris" element={<MesFavoris />} />
        <Route element={<Protege autorise={Boolean(compte)} connexion="/connexion" />}>
          <Route path="/commande" element={<Commande />} />
          <Route path="/commande/paiement" element={<Paiement />} />
          <Route path="/commande/paiement-en-cours" element={<PaiementEnCours />} />
          <Route path="/commande/paiement-echoue" element={<PaiementEchoue />} />
          <Route path="/commande/confirmation/:numero" element={<Confirmation />} />
          <Route path="/commandes" element={<MesCommandes />} />
          <Route path="/commandes/:numero" element={<Suivi />} />
          <Route path="/commandes/:numero/code" element={<CodeRemise />} />
          <Route path="/commandes/:numero/scan" element={<ScanSimulation />} />
          <Route path="/commandes/:numero/saisie" element={<SaisieRemise />} />
          <Route path="/commandes/:numero/livree" element={<CommandeLivree />} />
          <Route path="/compte" element={<MonCompte />} />
          <Route path="/compte/profil" element={<MonProfil />} />
          <Route path="/compte/adresses" element={<MesAdresses />} />
        </Route>
        {/* Ajouter ici une route par écran acheteur intégré. */}
        <Route path="*" element={<Bientot />} />
      </Route>

      <Route path="/livreur" element={<EspaceLivreur />}>
        <Route index element={<MesLivraisons />} />
        <Route path=":numero" element={<ScannerCode />} />
        <Route path=":numero/code" element={<SaisirCode />} />
        <Route path=":numero/confirmee" element={<RemiseConfirmee />} />
      </Route>

      <Route element={<Site vendeur />}>
        <Route path="/devenir-vendeur" element={<DevenirVendeur />} />
        <Route path="/vendeur/connexion" element={<ConnexionVendeur />} />
        <Route path="/vendeur/mot-de-passe-oublie" element={<MotDePasseOublie vendeur />} />
        <Route path="/vendeur/mot-de-passe-oublie/code" element={<CodeReinitialisation vendeur />} />
        <Route path="/vendeur/mot-de-passe-oublie/nouveau" element={<NouveauMotDePasse vendeur />} />
        <Route path="/vendeur/inscription" element={<InscriptionVendeur />} />
        <Route path="/vendeur/verification" element={<VerificationVendeur />} />
        <Route element={<Protege autorise={Boolean(vendeur)} connexion="/vendeur/connexion" />}>
          <Route path="/vendeur/creation/profil" element={<ProfilVendeur />} />
          <Route path="/vendeur/creation/boutique" element={<CreationBoutique />} />
        </Route>
      </Route>

      {/* Administration : ni en-tête ni pied de page du site. */}
      <Route path="/admin" element={<AdminProvider><Outlet /></AdminProvider>}>
        <Route path="connexion" element={<ConnexionAdmin />} />
        <Route path="verification" element={<VerificationAdmin />} />
        <Route path="mot-de-passe-oublie" element={<MotDePasseOublieAdmin />} />
        <Route path="mot-de-passe-oublie/code" element={<CodeReinitialisationAdmin />} />
        <Route path="mot-de-passe-oublie/nouveau" element={<NouveauMotDePasseAdmin />} />
        <Route path="mot-de-passe-oublie/termine" element={<MotDePasseModifieAdmin />} />
        <Route element={<EspaceAdmin />}>
          <Route index element={<TableauDeBordAdmin />} />
          <Route path="vendeuses" element={<VendeusesAdmin />} />
          <Route path="vendeuses/:id" element={<DossierVendeuseAdmin />} />
          <Route path="boutiques/:id" element={<BoutiqueAdmin />} />
          <Route path="produits" element={<ProduitsAdmin />} />
          <Route path="commandes" element={<CommandesAdmin />} />
          <Route path="commandes/:numero" element={<DetailCommandeAdmin />} />
          <Route path="questions" element={<QuestionsAdmin />} />
          <Route path="retours" element={<RetoursAdmin />} />
          <Route path="paiements" element={<PaiementsAdmin />} />
          <Route path="support" element={<SupportAdmin />} />
          <Route path="parametres" element={<ParametresAdmin />} />
          <Route path="notifications" element={<NotificationsAdmin />} />
          {/* Ajouter ici une route par écran admin intégré. */}
          <Route
            path="*"
            element={(
              <Bientot texte="Cet écran de l'administration est en cours d'intégration. Retrouvez l'activité sur le tableau de bord.">
                <Link className="bouton" to="/admin">Retour au tableau de bord</Link>
              </Bientot>
            )}
          />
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
          <Route path="boutique" element={<MaBoutique />} />
          <Route path="profil" element={<Parametres />} />
          <Route path="parametres" element={<Parametres />} />
          <Route path="notifications" element={<NotificationsVendeur />} />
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
