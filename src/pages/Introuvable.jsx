import { Link } from "react-router";
import EtatVide from "../components/EtatVide.jsx";

/** Produit ou rayon qui n'existe pas. */
export default function Introuvable({ texte }) {
  return (
    <EtatVide icone="recherche-grande" titre="Page introuvable" texte={texte} balise="h1">
      <div className="etat-vide__actions">
        <Link className="bouton bouton--grand" to="/">Retour à l'accueil</Link>
      </div>
    </EtatVide>
  );
}
