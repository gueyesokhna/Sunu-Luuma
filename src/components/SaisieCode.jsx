import { useEffect, useState } from "react";
import Icone from "./Icone.jsx";

const ATTENTE = 45; // secondes avant de pouvoir demander un nouveau code

/** Code reçu par SMS : un seul vrai champ, invisible, posé sur les cases. Le collage et le remplissage auto marchent. */
export default function SaisieCode({ longueur, code, onCode, className = "" }) {
  return (
    <div className={`code ${className}`} style={{ "--chiffres": longueur }}>
      <input
        aria-label={`Code à ${longueur} chiffres`}
        inputMode="numeric"
        autoComplete="one-time-code"
        autoFocus
        value={code}
        onChange={(evenement) => onCode(evenement.target.value.replace(/\D/g, "").slice(0, longueur))}
      />
      {Array.from({ length: longueur }, (_, index) => (
        <span
          key={index}
          aria-hidden="true"
          className={index < code.length ? "est-rempli" : index === code.length ? "est-actif" : undefined}
        >
          {code[index]}
        </span>
      ))}
    </div>
  );
}

/** Compte à rebours, puis bouton pour demander un nouveau code. */
export function RenvoiCode({ icone = "horloge" }) {
  const [reste, setReste] = useState(ATTENTE);

  useEffect(() => {
    if (!reste) return;
    const minuteur = setTimeout(() => setReste(reste - 1), 1000);
    return () => clearTimeout(minuteur);
  }, [reste]);

  return reste > 0 ? (
    <p className="verification__renvoi">
      <Icone nom={icone} />Renvoyer le code dans 0:{String(reste).padStart(2, "0")}
    </p>
  ) : (
    <button className="verification__lien" type="button" onClick={() => setReste(ATTENTE)}>Renvoyer le code</button>
  );
}