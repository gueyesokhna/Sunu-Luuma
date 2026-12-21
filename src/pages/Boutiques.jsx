import { useRef } from "react";
import { Link } from "react-router";
import EnteteRetour from "../components/EnteteRetour.jsx";
import Icone from "../components/Icone.jsx";
import LogoBoutique from "../components/LogoBoutique.jsx";
import Panneau from "../components/Panneau.jsx";
import Selecteur from "../components/Selecteur.jsx";
import { BOUTIQUES } from "../data/catalogue.js";
import { useParametres } from "../useParametres.js";

const RAYONS = [
  { id: "", nom: "Toutes" },
  { id: "soins", nom: "Beauté" },
  { id: "voiles", nom: "Voiles" },
  { id: "mode", nom: "Mode" },
  { id: "accessoires", nom: "Accessoires" },
];

const valeur = ({ note }) => Number(note.replace(",", "."));
const ville = ({ lieu }) => lieu.split(",")[0];
const VILLES = [...new Set(BOUTIQUES.map(ville))];

const TRIS = [
  { id: "note", nom: "Mieux notées", comparer: (a, b) => valeur(b) - valeur(a) || b.avis - a.avis },
  { id: "avis", nom: "Plus d'avis", comparer: (a, b) => b.avis - a.avis },
  { id: "nom", nom: "De A à Z", comparer: (a, b) => a.nom.localeCompare(b.nom, "fr") },
];

const NOTES = [
  { id: "", nom: "Toutes les notes" },
  { id: "4.5", nom: "4,5 et plus" },
  { id: "4.8", nom: "4,8 et plus" },
];

function CarteBoutique({ boutique: { id, nom, image, specialite, note, avis, lieu } }) {
  return (
    <li>
      <Link className="carte-boutique" to={`/boutiques/${id}`}>
        <LogoBoutique boutique={{ nom, logo: image }} />
        <div>
          <h2>{nom}<Icone nom="verifie-24" alt="Boutique vérifiée" width="16" height="16" /></h2>
          <p>{specialite}</p>
          <p className="carte-boutique__avis">
            <span aria-hidden="true">★</span> <span className="masque">Note : </span>{note} · {avis} avis · {lieu}
          </p>
        </div>
        <Icone nom="chevron-noir" />
      </Link>
    </li>
  );
}

/** Toutes les boutiques. Filtres et tri sont gardés dans l'adresse de la page. */
export default function Boutiques() {
  const { parametres, modifier, effacer } = useParametres();
  const filtres = useRef(null);

  const rayon = parametres.get("rayon") ?? "";
  const tri = TRIS.find(({ id }) => id === parametres.get("tri")) ?? TRIS[0];
  const villes = parametres.getAll("ville");
  const note = NOTES.find(({ id }) => id === parametres.get("note")) ?? NOTES[0];
  const nombreFiltres = villes.length + (note.id ? 1 : 0);

  const boutiques = BOUTIQUES
    .filter(({ rayons }) => !rayon || rayons.includes(rayon))
    .filter((boutique) => !villes.length || villes.includes(ville(boutique)))
    .filter((boutique) => valeur(boutique) >= Number(note.id))
    .sort(tri.comparer);
  const nombre = `${boutiques.length} boutique${boutiques.length > 1 ? "s" : ""}`;

  return (
    <>
      <EnteteRetour titre="Boutiques" />
      <div className="puces puces--defilement defilement" role="group" aria-label="Type de boutique">
        {RAYONS.map(({ id, nom }) => (
          <button key={id} className="puce" type="button" aria-pressed={rayon === id} onClick={() => modifier("rayon", id ? [id] : [])}>
            {nom}
          </button>
        ))}
      </div>

      <div className="outils">
        <p className="outils__nombre" role="status">{nombre}</p>
        <div className="outils__boutons">
          <button className="outil" type="button" aria-haspopup="dialog" onClick={() => filtres.current.showModal()}>
            <Icone nom="filtre" />Filtrer{nombreFiltres > 0 && ` (${nombreFiltres})`}
          </button>
          <Selecteur
            className="outil"
            etiquette="Trier les boutiques"
            valeur={tri.id}
            options={TRIS}
            onChange={(id) => modifier("tri", id === TRIS[0].id ? [] : [id])}
          >
            {tri.nom}<Icone nom="chevron-tri" />
          </Selecteur>
        </div>
      </div>

      <div className="liste">
        {boutiques.length > 0
          ? <ul className="liste-boutiques">{boutiques.map((boutique) => <CarteBoutique key={boutique.id} boutique={boutique} />)}</ul>
          : (
            <div className="liste__vide">
              <p>Aucune boutique ne correspond à ces filtres.</p>
              <button className="bouton bouton--secondaire" type="button" onClick={() => effacer()}>Effacer les filtres</button>
            </div>
          )}
        <div className="boutiques__vendre">
          <div>
            <h2>Vous êtes entrepreneure ?</h2>
            <p>Ouvrez votre vitrine sur Sunu Luuma : gratuit, commission de 10 % seulement sur les ventes.</p>
          </div>
          <Link to="/devenir-vendeur">Créer ma boutique →</Link>
        </div>
      </div>

      <Panneau ref={filtres} titre="Filtrer" className="filtres">
        <fieldset>
          <legend>Note</legend>
          {NOTES.map(({ id, nom }) => (
            <label key={id}>
              <input type="radio" name="note" checked={note.id === id} onChange={() => modifier("note", id ? [id] : [])} />
              {nom}
            </label>
          ))}
        </fieldset>
        <fieldset>
          <legend>Ville</legend>
          {VILLES.map((nom) => (
            <label key={nom}>
              <input
                type="checkbox" checked={villes.includes(nom)}
                onChange={() => modifier("ville", villes.includes(nom) ? villes.filter((autre) => autre !== nom) : [...villes, nom])}
              />
              {nom}
            </label>
          ))}
        </fieldset>
        <div className="filtres__actions">
          <button className="bouton bouton--secondaire bouton--grand" type="button" onClick={() => effacer("note", "ville")}>Effacer</button>
          <button className="bouton bouton--grand" type="button" onClick={() => filtres.current.close()}>Voir {nombre}</button>
        </div>
      </Panneau>
    </>
  );
}
