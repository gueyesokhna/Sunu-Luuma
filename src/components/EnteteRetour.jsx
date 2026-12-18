import { useLocation, useNavigate } from "react-router";
import Icone from "./Icone.jsx";
import LienPanier from "./LienPanier.jsx";

/** Revient à l'écran précédent, ou à `repli` si la visite a commencé ici. */
export function BoutonRetour({ repli = "/" }) {
  const naviguer = useNavigate();
  const { key } = useLocation();

  return (
    <button
      className="bouton-icone bouton-retour"
      type="button"
      aria-label="Retour"
      onClick={() => (key === "default" ? naviguer(repli) : naviguer(-1))}
    >
      <Icone nom="retour" />
    </button>
  );
}

/**
 * En-tête des écrans intérieurs. Sur mobile il remplace l'en-tête du site ;
 * au-delà, il devient le titre de la page (voir responsive.css).
 */
export default function EnteteRetour({ titre, repli, balise: Titre = "h1", panier = true }) {
  return (
    <div className="entete-retour">
      <BoutonRetour repli={repli} />
      <Titre className="entete-retour__titre">{titre}</Titre>
      <div className="entete-retour__fin">{panier && <LienPanier />}</div>
    </div>
  );
}
