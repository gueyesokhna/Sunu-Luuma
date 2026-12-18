import { useEffect, useState } from "react";
import { Navigate, useLocation, useNavigate } from "react-router";
import { useAchats } from "../AchatsContext.jsx";
import { useCompte } from "../CompteContext.jsx";
import Icone from "../components/Icone.jsx";
import { MOYENS_DE_PAIEMENT } from "../data/catalogue.js";
import { payer } from "../data/payer.js";
import { ajouterJours } from "../dates.js";
import { formaterPrix } from "../formaterPrix.js";

/** Attente du paiement, puis création de la commande ou écran d'échec. */
export default function PaiementEnCours() {
  const naviguer = useNavigate();
  const { state } = useLocation(); // { moyen, echec, nouvelleTentative }
  const { compte, prochainNumero, ajouterCommande } = useCompte();
  const { articles, montants, codePromo, zone, viderPanier } = useAchats();
  const moyen = MOYENS_DE_PAIEMENT.find(({ id }) => id === state?.moyen);
  // Décidé à l'arrivée : le panier se vide ensuite, une fois le paiement reçu.
  const [possible] = useState(Boolean(moyen && compte.adresse && articles.length));

  useEffect(() => {
    if (!possible) return;
    let abandonne = false;

    payer({ montant: montants.total, moyen: moyen.id, echec: state.echec }).then((reussi) => {
      if (abandonne) return;
      if (!reussi) return naviguer("/commande/paiement-echoue", { replace: true, state: { moyen: moyen.id } });

      const date = new Date();
      ajouterCommande({
        numero: prochainNumero,
        date: date.toISOString(),
        livraisonPrevue: ajouterJours(date, zone.jours).toISOString(),
        articles: articles.map(({ produit: { id, nom, image, prix, boutique }, quantite }) =>
          ({ id, nom, image, prix, boutique, quantite })),
        montants,
        codePromo,
        zone: zone.nom,
        moyen: moyen.nom,
        adresse: compte.adresse,
        codeRemise: String(Math.floor(1000 + Math.random() * 9000)),
      });
      viderPanier();
      naviguer(`/commande/confirmation/${prochainNumero}`, { replace: true });
    });

    return () => {
      abandonne = true;
    };
    // Une seule demande de paiement par visite de la page.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  if (!possible) return <Navigate to="/commande/paiement" replace />;

  const mobile = !moyen.autre;
  return (
    <div className="attente plein-ecran" role="status">
      <div className="attente__picto"><Icone nom="portefeuille" /></div>
      <h1>{state.nouvelleTentative ? "Nouvelle tentative…" : "Paiement en cours…"}</h1>
      <p>
        {state.nouvelleTentative
          ? `Nous relançons le paiement ${moyen.nom}. Cela ne prend que quelques secondes.`
          : mobile
            ? "Validez la demande sur votre téléphone (Wave, Orange Money ou Free Money). Ne fermez pas cette page."
            : "Nous vérifions votre carte bancaire. Ne fermez pas cette page."}
      </p>
      <div className="attente__points" aria-hidden="true"><span /><span /><span /></div>
      <p className="attente__montant">
        {state.nouvelleTentative ? moyen.nom : "Montant"} · {formaterPrix(montants.total)}
      </p>
      <p className="securite"><Icone nom="cadenas" />Paiement protégé par Sunu Luuma</p>
    </div>
  );
}
