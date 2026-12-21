import { CATEGORIES } from "../data/vendeur.js";

/** Catégories d'une boutique, à cocher sous forme de puces. */
export default function ChoixCategories({ categories, onChange, erreur }) {
  return (
    <fieldset className="champ">
      <legend className="champ__etiquette">Catégories principales</legend>
      <div className="puces">
        {CATEGORIES.map((nom) => {
          const choisie = categories.includes(nom);
          return (
            <button
              key={nom} className="puce" type="button" aria-pressed={choisie}
              onClick={() => onChange(CATEGORIES.filter((c) => (c === nom ? !choisie : categories.includes(c))))}
            >
              {nom}
            </button>
          );
        })}
      </div>
      {erreur && <p className="erreur" role="alert">{erreur}</p>}
    </fieldset>
  );
}
