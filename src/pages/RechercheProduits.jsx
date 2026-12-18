import { useRef } from "react";
import { Link, useSearchParams } from "react-router";
import { GrilleProduits } from "../components/CarteProduit.jsx";
import { BoutonRetour } from "../components/EnteteRetour.jsx";
import EtatVide from "../components/EtatVide.jsx";
import Icone from "../components/Icone.jsx";
import { SUGGESTIONS } from "../data/catalogue.js";
import { rechercher } from "../data/rechercher.js";
import { useStockage } from "../useStockage.js";

const IDEES = ["Soins visage", "Voiles", "Sacs"];
const RECENTES_DE_DEPART = ["crème visage", "voile noir", "sac"]; // exemples de la maquette

function Puces({ textes, choisir }) {
  return (
    <div className="puces">
      {textes.map((texte) => (
        <button key={texte} className="puce" type="button" onClick={() => choisir(texte)}>{texte}</button>
      ))}
    </div>
  );
}

/** Recherche de produits. Le texte cherché est dans l'adresse : /recherche?q=… */
export default function RechercheProduits() {
  const [parametres, setParametres] = useSearchParams();
  const [recentes, setRecentes] = useStockage("recherches", RECENTES_DE_DEPART);
  const champ = useRef(null);

  const saisie = parametres.get("q") ?? "";
  const requete = saisie.trim();
  const resultats = rechercher(requete);
  const suggestions = SUGGESTIONS.filter((produit) => !resultats.includes(produit)).slice(0, 4);

  const chercher = (texte) => setParametres(texte ? { q: texte } : {}, { replace: true });
  const retenir = (texte) =>
    texte && setRecentes((r) => [texte, ...r.filter((autre) => autre !== texte)].slice(0, 3));
  const choisir = (texte) => {
    chercher(texte);
    retenir(texte);
  };

  return (
    <>
      <h1 className="masque">Recherche</h1>
      <div className="entete-recherche">
        <BoutonRetour />
        <form
          className="champ-recherche"
          role="search"
          onSubmit={(evenement) => {
            evenement.preventDefault();
            retenir(requete);
            champ.current.blur(); // referme le clavier du téléphone
          }}
        >
          <span className="recherche__icone"><Icone nom="recherche" /></span>
          <input
            ref={champ}
            type="search"
            enterKeyHint="search"
            autoFocus={!saisie}
            placeholder="Rechercher un produit, une boutique"
            aria-label="Rechercher un produit, une boutique"
            value={saisie}
            onChange={(evenement) => chercher(evenement.target.value)}
          />
          {saisie && (
            <button
              className="champ-recherche__effacer"
              type="button"
              aria-label="Effacer la recherche"
              onClick={() => {
                chercher("");
                champ.current.focus();
              }}
            >
              <Icone nom="effacer" />
            </button>
          )}
        </form>
      </div>

      {requete && resultats.length === 0 ? (
        <EtatVide
          className="etat-vide--recherche"
          icone="recherche-grande"
          titre={`Aucun résultat pour «\u00a0${requete}\u00a0»`}
          texte="Vérifiez l'orthographe ou essayez un mot plus général."
        >
          <Puces textes={IDEES} choisir={choisir} />
          <div className="etat-vide__actions">
            <Link className="bouton bouton--secondaire bouton--grand" to="/categories">Voir toutes les catégories</Link>
          </div>
        </EtatVide>
      ) : (
        <>
          <section className="recentes">
            <h2>Recherches récentes</h2>
            <Puces textes={recentes} choisir={choisir} />
          </section>

          {requete && (
            <section className="resultats">
              <h2 role="status">
                {resultats.length} résultat{resultats.length > 1 ? "s" : ""} pour «&nbsp;{requete}&nbsp;»
              </h2>
              <GrilleProduits produits={resultats} />
            </section>
          )}

          <section className="suggestions">
            <h2>Vous aimerez aussi</h2>
            <GrilleProduits produits={suggestions} />
          </section>
        </>
      )}
    </>
  );
}
