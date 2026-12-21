import { useState } from "react";
import { Navigate, useLocation, useNavigate, useSearchParams } from "react-router";
import { useAchats } from "../AchatsContext.jsx";
import { useCompte } from "../CompteContext.jsx";
import Encadre from "../components/Encadre.jsx";
import EnteteRetour from "../components/EnteteRetour.jsx";
import Etapes from "../components/Etapes.jsx";
import Icone from "../components/Icone.jsx";
import OptionRadio from "../components/OptionRadio.jsx";
import { MOYENS_DE_PAIEMENT } from "../data/catalogue.js";
import { formaterPrix } from "../formaterPrix.js";

const GARANTIES = [
  {
    icone: "bouclier",
    titre: "Votre argent est protégé",
    texte: "Sunu Luuma garde le paiement et ne le reverse au vendeur qu'après la réception de votre colis.",
  },
  {
    icone: "retour-garanti",
    titre: "Retour garanti 7 jours",
    texte: "Produit non conforme ? Vous êtes remboursée.",
  },
];

/** Étape 2 de la commande : choix du moyen de paiement. */
export default function Paiement() {
  const naviguer = useNavigate();
  const { state } = useLocation();
  const [parametres] = useSearchParams();
  const { compte } = useCompte();
  const { articles, montants } = useAchats();
  const [moyen, setMoyen] = useState(
    MOYENS_DE_PAIEMENT.some(({ id }) => id === state?.moyen) ? state.moyen : MOYENS_DE_PAIEMENT[0].id,
  );

  if (!articles.length) return <Navigate to="/panier" replace />;
  if (!compte.adresse) return <Navigate to="/commande" replace />;

  const options = (autre) =>
    MOYENS_DE_PAIEMENT.filter((m) => Boolean(m.autre) === autre).map(({ id, nom, texte, logo }) => (
      <OptionRadio
        key={id}
        groupe="moyen"
        choisie={id === moyen}
        onChoisir={() => setMoyen(id)}
        visuel={logo ? <img src={logo} alt="" /> : <Icone nom="carte-bancaire" />}
        titre={nom}
        texte={texte}
      />
    ));

  return (
    <>
      <EnteteRetour titre="Paiement" repli="/commande" panier={false} />
      <Etapes active={2} />
      <div className="commande">
        <section className="bloc bloc--paiement" role="radiogroup" aria-labelledby="titre-paiement">
          <h2 id="titre-paiement">Choisissez votre moyen de paiement</h2>
          <p className="bloc__surtitre">Paiement mobile · Recommandé</p>
          {options(false)}
          <p className="bloc__surtitre">Autre moyen</p>
          {options(true)}
        </section>

        <div className="commande__resume">
          <div className="bloc"><Encadre lignes={GARANTIES} /></div>
          <div className="bloc bloc--montants">
            <dl className="montants">
              <div className="montants__total montants__total--seul">
                <dt>Total à payer</dt>
                <dd>{formaterPrix(montants.total)}</dd>
              </div>
            </dl>
          </div>
          <div className="barre-fixe">
            <button
              className="bouton bouton--grand"
              type="button"
              onClick={() =>
                naviguer("/commande/paiement-en-cours", {
                  state: { moyen, echec: parametres.get("simuler") === "echec" },
                })}
            >
              Payer maintenant
            </button>
          </div>
        </div>
      </div>
    </>
  );
}
