import { Link } from "react-router";
import Icone from "./Icone.jsx";

/** Ligne qui ouvre une page (`to`) ou une fenêtre (`onClick`). `valeur` : choix actuel, à droite. */
export function LigneReglage({ icone, nom, valeur, to, onClick, sortie = false }) {
  const contenu = (
    <>
      {icone && <span className="reglage__icone"><Icone nom={icone} /></span>}
      <span className="reglage__nom">{nom}</span>
      {valeur && <span className="reglage__valeur">{valeur}</span>}
      {!sortie && <Icone nom={valeur ? "chevron-18" : "chevron-droit"} />}
    </>
  );
  const className = `reglage ${sortie ? "reglage--sortie" : ""}`;

  return (
    <li>
      {to
        ? <Link className={className} to={to}>{contenu}</Link>
        : <button className={className} type="button" aria-haspopup={sortie ? undefined : "dialog"} onClick={onClick}>{contenu}</button>}
    </li>
  );
}

/** Ligne avec un interrupteur marche / arrêt. */
export function Interrupteur({ nom, texte, actif, onChange }) {
  return (
    <li>
      <label className="reglage reglage--interrupteur">
        <span className="reglage__nom">{nom}{texte && <small>{texte}</small>}</span>
        <input type="checkbox" role="switch" checked={actif} onChange={(evenement) => onChange(evenement.target.checked)} />
      </label>
    </li>
  );
}
