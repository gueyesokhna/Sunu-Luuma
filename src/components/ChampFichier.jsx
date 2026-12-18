import { useId, useState } from "react";
import Icone from "./Icone.jsx";

const TAILLE_MAX = 10 * 1024 * 1024;

/**
 * Choix d'un fichier, au clic ou en le déposant. `types` : types acceptés, ex. ["image/jpeg"].
 * `multiple` : plusieurs fichiers à la fois, `onFichier` est appelé pour chacun.
 * Sans `children`, affiche la zone de dépôt de la maquette ; sinon, `children` sert de bouton.
 */
export default function ChampFichier({ titre, texte, types, onFichier, erreur, choisi, multiple = false, className = "depot", children }) {
  const id = useId();
  const [refus, setRefus] = useState("");
  const [survol, setSurvol] = useState(false);
  const message = refus || erreur;

  const recevoir = async (liste) => {
    const fichiers = [...liste].slice(0, multiple ? undefined : 1);
    if (!fichiers.length) return;
    let probleme = "";
    for (const fichier of fichiers) {
      if (!types.includes(fichier.type)) probleme = "Ce format n'est pas accepté.";
      else if (fichier.size > TAILLE_MAX) probleme = "Ce fichier est trop lourd (10 Mo maximum).";
      else {
        try {
          await onFichier(fichier);
        } catch (erreurLecture) {
          probleme = erreurLecture.message;
        }
      }
    }
    setRefus(probleme);
  };

  return (
    <div className="champ-fichier">
      <label
        className={`${className} ${survol ? "est-survole" : ""}`}
        onDragOver={(evenement) => {
          evenement.preventDefault();
          setSurvol(true);
        }}
        onDragLeave={() => setSurvol(false)}
        onDrop={(evenement) => {
          evenement.preventDefault();
          setSurvol(false);
          recevoir(evenement.dataTransfer.files);
        }}
      >
        <input
          className="masque"
          type="file"
          accept={types.join(",")}
          multiple={multiple}
          aria-invalid={Boolean(message)}
          aria-describedby={message ? id : undefined}
          onChange={(evenement) => {
            recevoir(evenement.target.files);
            evenement.target.value = ""; // permet de rechoisir le même fichier
          }}
        />
        {children ?? (
          <>
            <Icone nom="televerser" />
            <span className="depot__titre">{choisi || titre}</span>
            <span>{choisi ? "Fichier ajouté · Toucher pour changer" : texte}</span>
          </>
        )}
      </label>
      {message && <p className="erreur" id={id} role="alert">{message}</p>}
    </div>
  );
}
