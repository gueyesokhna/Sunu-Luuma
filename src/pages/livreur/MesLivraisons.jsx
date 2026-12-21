import { Link } from "react-router";
import { useCompte } from "../../CompteContext.jsx";
import EtatVide from "../../components/EtatVide.jsx";
import Icone from "../../components/Icone.jsx";

/** Colis à remettre, le plus ancien d'abord. */
export default function MesLivraisons() {
  const { livraisons } = useCompte();
  const aRemettre = livraisons.filter(({ recueLe }) => !recueLe).reverse();

  return (
    <div className="livraisons">
      <h1>Mes livraisons</h1>
      <p className="livraisons__demo">Démonstration : ce sont les commandes passées dans ce navigateur.</p>
      {aRemettre.length > 0
        ? (
          <ul>
            {aRemettre.map(({ numero, zone, adresse }) => (
              <li key={numero}>
                <Link className="cadre livreur" to={`/livreur/${numero}`}>
                  <span><Icone nom="colis-noir" /></span>
                  <div>
                    <p>Commande {numero}</p>
                    <p className="livreur__code">{adresse?.lieu ?? zone}</p>
                  </div>
                  <Icone nom="chevron-noir" />
                </Link>
              </li>
            ))}
          </ul>
        )
        : <EtatVide icone="succes-44" titre="Aucun colis à remettre" texte="Les nouvelles livraisons s'afficheront ici." />}
    </div>
  );
}
