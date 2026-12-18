import { Link } from "react-router";
import { formaterPrix } from "../formaterPrix.js";
import { useAjoutPanier } from "../useAjoutPanier.js";
import BoutonFavori from "./BoutonFavori.jsx";
import Icone from "./Icone.jsx";

export default function CarteProduit({ produit }) {
  const { id, nom, boutique, prix, image } = produit;
  const { ajoute, epuise, ajouter } = useAjoutPanier(produit);

  return (
    <article className="carte">
      <img className="carte__visuel" src={image} alt="" loading="lazy" />
      <h3 className="carte__nom"><Link to={`/produits/${id}`}>{nom}</Link></h3>
      <p className="carte__boutique"><Icone nom="boutique" />{boutique}</p>
      <p className="carte__prix">{formaterPrix(prix)}</p>
      <button
        className={`carte__ajouter ${ajoute ? "est-ajoute" : ""}`}
        type="button"
        aria-label={epuise ? `${nom} : tout le stock est dans votre panier` : `Ajouter ${nom} au panier`}
        disabled={epuise && !ajoute}
        onClick={ajouter}
      >
        {ajoute ? <Icone nom="valider" width="16" height="16" /> : <Icone nom="panier-bouton" />}
        {ajoute ? "Ajouté" : epuise ? "Stock atteint" : "Ajouter"}
      </button>
      <BoutonFavori produit={produit} />
    </article>
  );
}

/** Grille de cartes produit. */
export function GrilleProduits({ produits, className = "" }) {
  return (
    <ul className={`produits produits--grille ${className}`}>
      {produits.map((produit) => <li key={produit.id}><CarteProduit produit={produit} /></li>)}
    </ul>
  );
}
