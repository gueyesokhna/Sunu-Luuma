import Icone from "./Icone.jsx";

const ETAPES = ["Livraison", "Paiement", "Confirmation"];

/** Progression de la commande. `active` : numéro de l'étape en cours (1 à 3). */
export default function Etapes({ active }) {
  return (
    <ol className="etapes" aria-label="Étapes de la commande">
      {ETAPES.map((nom, index) => {
        const numero = index + 1;
        const etat = numero < active ? "faite" : numero === active ? "active" : "a-venir";
        return (
          <li key={nom} className={`etape etape--${etat}`} aria-current={etat === "active" ? "step" : undefined}>
            <span className="etape__pastille">
              {etat === "faite" ? <Icone nom="etape-valider" width="14" height="14" alt="Terminé" /> : numero}
            </span>
            <span className="etape__nom">{nom}</span>
          </li>
        );
      })}
    </ol>
  );
}
