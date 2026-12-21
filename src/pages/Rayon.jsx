import { useRef } from "react";
import { useParams } from "react-router";
import { GrilleProduits } from "../components/CarteProduit.jsx";
import EnteteRetour from "../components/EnteteRetour.jsx";
import FiltresDialogue, { TRANCHES_DE_PRIX } from "../components/FiltresDialogue.jsx";
import Icone from "../components/Icone.jsx";
import Selecteur from "../components/Selecteur.jsx";
import { RAYONS } from "../data/catalogue.js";
import { PRODUITS } from "../data/produits.js";
import { useParametres } from "../useParametres.js";
import Introuvable from "./Introuvable.jsx";

const TRIS = [
  { id: "popularite", nom: "Popularité", comparer: () => 0 }, // ordre du catalogue
  { id: "prix-croissant", nom: "Prix croissant", comparer: (a, b) => a.prix - b.prix },
  { id: "prix-decroissant", nom: "Prix décroissant", comparer: (a, b) => b.prix - a.prix },
];

/** Page « Tous les produits » : les rayons y servent de types. */
const TOUS = {
  titre: "Tous les produits",
  types: RAYONS.map(({ id, nom, titre }) => ({ id, nom: id === "soins" ? titre : nom })),
};

/** Produits d'un rayon, ou de tout le site avec `tous`. Filtres et tri sont gardés dans l'adresse de la page. */
export default function Rayon({ tous }) {
  const { id: idRayon } = useParams();
  const rayon = tous ? TOUS : RAYONS.find(({ id }) => id === idRayon);
  const { parametres, modifier, effacer } = useParametres();
  const filtres = useRef(null);

  if (!rayon) return <Introuvable texte="Ce rayon n'existe pas ou a été retiré." />;

  const type = parametres.get("type") ?? "";
  const tri = TRIS.find(({ id }) => id === parametres.get("tri")) ?? TRIS[0];
  const choixBoutiques = parametres.getAll("boutique");
  const tranche = TRANCHES_DE_PRIX.find(({ id }) => id === parametres.get("prix"));
  const nombreFiltres = choixBoutiques.length + (tranche ? 1 : 0);

  const duRayon = tous ? PRODUITS : PRODUITS.filter((produit) => produit.rayon === rayon.id);
  const produits = duRayon
    .filter((p) => !type || (tous ? p.rayon === type : p.types.includes(type)))
    .filter((p) => !choixBoutiques.length || choixBoutiques.includes(p.boutique))
    .filter((p) => !tranche || (p.prix >= tranche.min && p.prix <= tranche.max))
    .sort(tri.comparer);

  return (
    <>
      <EnteteRetour titre={rayon.titre} repli={tous ? "/" : "/categories"} />

      {rayon.types.length > 0 && (
        <div className="puces puces--defilement defilement" role="group" aria-label="Type de produit">
          {[{ id: "", nom: "Tout" }, ...rayon.types].map(({ id, nom }) => (
            <button
              key={id}
              className="puce"
              type="button"
              aria-pressed={type === id}
              onClick={() => modifier("type", id ? [id] : [])}
            >
              {nom}
            </button>
          ))}
        </div>
      )}

      <div className="outils">
        <p className="outils__nombre" role="status">{produits.length} produit{produits.length > 1 ? "s" : ""}</p>
        <div className="outils__boutons">
          <button className="outil" type="button" aria-haspopup="dialog" onClick={() => filtres.current.showModal()}>
            <Icone nom="filtre" />Filtrer{nombreFiltres > 0 && ` (${nombreFiltres})`}
          </button>
          <Selecteur
            className="outil"
            etiquette="Trier les produits"
            valeur={tri.id}
            options={TRIS}
            onChange={(valeur) => modifier("tri", valeur === TRIS[0].id ? [] : [valeur])}
          >
            Trier : {tri.nom}<Icone nom="chevron-tri" />
          </Selecteur>
        </div>
      </div>

      <div className="liste">
        {produits.length > 0
          ? <GrilleProduits produits={produits} />
          : (
            <div className="liste__vide">
              <p>Aucun produit ne correspond à ces filtres.</p>
              <button className="bouton bouton--secondaire" type="button" onClick={() => effacer()}>
                Effacer les filtres
              </button>
            </div>
          )}
      </div>

      <FiltresDialogue
        ref={filtres}
        boutiques={[...new Set(duRayon.map((p) => p.boutique))]}
        choixBoutiques={choixBoutiques}
        choixPrix={tranche?.id ?? ""}
        nombre={produits.length}
        modifier={modifier}
        effacer={() => effacer("boutique", "prix")}
      />
    </>
  );
}
