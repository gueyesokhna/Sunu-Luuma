import Panneau from "./Panneau.jsx";

export const TRANCHES_DE_PRIX = [
  { id: "bas", nom: "Moins de 5\u00a0000\u00a0FCFA", min: 0, max: 4999 },
  { id: "moyen", nom: "De 5\u00a0000 à 15\u00a0000\u00a0FCFA", min: 5000, max: 15000 },
  { id: "haut", nom: "Plus de 15\u00a0000\u00a0FCFA", min: 15001, max: Infinity },
];

/** Panneau « Filtrer ». Les choix s'appliquent aussitôt. */
export default function FiltresDialogue({ ref, boutiques, choixBoutiques, choixPrix, nombre, modifier, effacer }) {
  const basculer = (nom) =>
    modifier("boutique", choixBoutiques.includes(nom)
      ? choixBoutiques.filter((autre) => autre !== nom)
      : [...choixBoutiques, nom]);

  return (
    <Panneau ref={ref} titre="Filtrer" className="filtres">
      <fieldset>
        <legend>Prix</legend>
        {[{ id: "", nom: "Tous les prix" }, ...TRANCHES_DE_PRIX].map(({ id, nom }) => (
          <label key={id}>
            <input
              type="radio"
              name="prix"
              checked={choixPrix === id}
              onChange={() => modifier("prix", id ? [id] : [])}
            />
            {nom}
          </label>
        ))}
      </fieldset>

      <fieldset>
        <legend>Boutique</legend>
        {boutiques.map((nom) => (
          <label key={nom}>
            <input type="checkbox" checked={choixBoutiques.includes(nom)} onChange={() => basculer(nom)} />
            {nom}
          </label>
        ))}
      </fieldset>

      <div className="filtres__actions">
        <button className="bouton bouton--secondaire bouton--grand" type="button" onClick={effacer}>Effacer</button>
        <button className="bouton bouton--grand" type="button" onClick={() => ref.current.close()}>
          Voir {nombre} produit{nombre > 1 ? "s" : ""}
        </button>
      </div>
    </Panneau>
  );
}
