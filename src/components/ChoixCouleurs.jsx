import { useState } from "react";
import { COULEURS } from "../data/produitsVendeur.js";

/** Couleurs disponibles : celles proposées, plus celles écrites par le vendeur. */
export default function ChoixCouleurs({ choisies, onChange }) {
  const [ajoutees, setAjoutees] = useState(() => choisies.filter((couleur) => !COULEURS.includes(couleur)));
  const [saisie, setSaisie] = useState(null); // null : champ fermé
  const toutes = [...COULEURS, ...ajoutees];

  const ajouter = () => {
    const texte = saisie?.trim();
    setSaisie(null);
    if (!texte) return;
    const couleur = toutes.find((autre) => autre.toLowerCase() === texte.toLowerCase())
      ?? texte[0].toUpperCase() + texte.slice(1);
    if (!toutes.includes(couleur)) setAjoutees([...ajoutees, couleur]);
    if (!choisies.includes(couleur)) onChange([...choisies, couleur]);
  };

  return (
    <fieldset className="champ">
      <legend className="champ__etiquette">Couleurs disponibles</legend>
      <div className="puces">
        {toutes.map((couleur) => {
          const choisie = choisies.includes(couleur);
          return (
            <button
              key={couleur} className="puce" type="button" aria-pressed={choisie}
              onClick={() => onChange(choisie ? choisies.filter((c) => c !== couleur) : [...choisies, couleur])}
            >
              {couleur}
            </button>
          );
        })}
        {saisie === null ? (
          <button className="puce" type="button" onClick={() => setSaisie("")}>+ Ajouter</button>
        ) : (
          <input
            className="puce puce--saisie" aria-label="Nouvelle couleur" placeholder="Ex. Vert" maxLength="20" autoFocus
            value={saisie}
            onChange={(evenement) => setSaisie(evenement.target.value)}
            onBlur={ajouter}
            onKeyDown={(evenement) => {
              if (evenement.key === "Escape") setSaisie(null);
              if (evenement.key !== "Enter") return;
              evenement.preventDefault(); // n'envoie pas le formulaire
              ajouter();
            }}
          />
        )}
      </div>
    </fieldset>
  );
}
