import { Link, Navigate, useParams } from "react-router";
import Encadre from "../../components/Encadre.jsx";
import EnteteRetour from "../../components/EnteteRetour.jsx";
import EtatProduit from "../../components/EtatProduit.jsx";
import Icone from "../../components/Icone.jsx";
import { formaterPrix } from "../../formaterPrix.js";
import { useProduitsVendeur } from "../../useProduitsVendeur.js";

export default function ProduitPublie() {
  const { id } = useParams();
  const { produits } = useProduitsVendeur();
  const produit = produits.find((autre) => autre.id === id);

  if (!produit?.publie) return <Navigate to="/vendeur/produits" replace />;

  return (
    <div className="publie">
      <EnteteRetour titre="Produit publié" balise="p" repli="/vendeur/produits" panier={false} />
      <div className="publie__contenu">
        <div className="publie__picto"><Icone nom="succes-vert" /></div>
        <h1>Votre produit est en ligne&nbsp;!</h1>
        <p className="publie__texte">
          Les clientes peuvent dès maintenant le trouver dans la catégorie {produit.categorie} et sur votre vitrine.
        </p>
        <div className="cadre publie__produit">
          <img src={produit.photos[0]} alt="" width="84" height="84" />
          <div>
            <p>{produit.nom}</p>
            <p className="publie__prix">{formaterPrix(produit.prix)}</p>
            <EtatProduit produit={produit} />
          </div>
        </div>
        {produit.photos.length < 4 && (
          <Encadre
            lignes={[{
              icone: "etiquette",
              titre: "Astuce",
              texte: "Ajoutez au moins 4 photos : les produits bien illustrés se vendent 2 fois plus vite.",
            }]}
          />
        )}
      </div>
      <div className="publie__actions">
        <Link className="bouton bouton--grand" to="/vendeur/boutique">Voir ma vitrine</Link>
        <Link className="bouton bouton--secondaire bouton--grand" to="/vendeur/produits/nouveau">Ajouter un autre produit</Link>
        <Link className="bouton bouton--texte bouton--grand" to="/vendeur">Retour au tableau de bord</Link>
      </div>
    </div>
  );
}
