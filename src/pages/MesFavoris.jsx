import { Link } from "react-router";
import { useAchats } from "../AchatsContext.jsx";
import { GrilleProduits } from "../components/CarteProduit.jsx";
import EnteteRetour from "../components/EnteteRetour.jsx";
import { trouverProduit } from "../data/produits.js";

/** Produits marqués d'un cœur, le dernier ajouté d'abord. Écran absent de la maquette. */
export default function MesFavoris() {
  const { favoris } = useAchats();
  const produits = favoris.map(trouverProduit).filter(Boolean).reverse();

  return (
    <>
      <EnteteRetour titre="Mes favoris" repli="/compte" />
      <div className="liste">
        {produits.length > 0
          ? <GrilleProduits produits={produits} />
          : (
            <div className="liste__vide">
              <p>Vous n'avez pas encore de favori. Touchez le cœur d'un produit pour le retrouver ici.</p>
              <Link className="bouton" to="/">Découvrir les produits</Link>
            </div>
          )}
      </div>
    </>
  );
}
