import { useEffect, useRef, useState } from "react";
import Panneau from "./Panneau.jsx";

/**
 * Formulaire dans une fenêtre, ouverte dès son affichage.
 * `onEnregistrer(champs)` enregistre, ou lève une erreur à afficher ; la fenêtre se ferme ensuite.
 * `action` : texte du bouton. `onFermer` : à utiliser pour retirer la fenêtre de la page.
 */
export default function FenetreFormulaire({ titre, action = "Enregistrer", onEnregistrer, onFermer, children }) {
  const fenetre = useRef(null);
  const [erreur, setErreur] = useState("");
  const [envoi, setEnvoi] = useState(false);

  useEffect(() => {
    if (!fenetre.current.open) fenetre.current.showModal();
  }, []);

  const envoyer = async (evenement) => {
    evenement.preventDefault();
    const champs = Object.fromEntries(new FormData(evenement.currentTarget));
    setEnvoi(true);
    setErreur("");
    try {
      await onEnregistrer(champs);
      fenetre.current?.close();
    } catch (probleme) {
      setErreur(probleme.name === "QuotaExceededError"
        ? "Ce navigateur n'a plus de place. Retirez une image ou choisissez-en une plus légère."
        : probleme.message);
      setEnvoi(false);
    }
  };

  return (
    <Panneau ref={fenetre} titre={titre} onClose={onFermer}>
      <form className="fenetre-formulaire" onSubmit={envoyer}>
        {children}
        {erreur && <p className="erreur" role="alert">{erreur}</p>}
        <button className="bouton bouton--grand" type="submit" disabled={envoi}>{action}</button>
      </form>
    </Panneau>
  );
}
