import { Link, Outlet, useParams } from "react-router";
import { useCompte } from "../../CompteContext.jsx";
import EtatVide from "../../components/EtatVide.jsx";
import Icone from "../../components/Icone.jsx";

/**
 * Espace des livreurs Sunu Luuma, ouvert sans connexion le temps de la démonstration :
 * l'accès et la vérification du code devront être faits par le serveur.
 */
export default function EspaceLivreur() {
  const { numero } = useParams();
  const { livraisons } = useCompte();
  const livraison = livraisons.find((autre) => autre.numero === numero);

  return (
    <div className="page espace-livreur">
      <header className="espace-livreur__barre">
        <Link to="/livreur" aria-label="Mes livraisons"><Icone nom="logo" width="64" height="30" /></Link>
        <p>Espace livreur</p>
      </header>
      <main>
        {numero && !livraison
          ? (
            <EtatVide icone="recherche-grande" titre="Livraison introuvable" texte="Vérifiez le numéro de la commande." balise="h1">
              <Link className="bouton" to="/livreur">Mes livraisons</Link>
            </EtatVide>
          )
          : <Outlet context={livraison} />}
      </main>
    </div>
  );
}
