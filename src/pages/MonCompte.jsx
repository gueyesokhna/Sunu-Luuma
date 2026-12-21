import { startTransition } from "react";
import { Link, useNavigate } from "react-router";
import { useAchats } from "../AchatsContext.jsx";
import { useCompte } from "../CompteContext.jsx";
import Badge from "../components/Badge.jsx";
import EnteteRetour from "../components/EnteteRetour.jsx";
import Icone from "../components/Icone.jsx";
import LogoBoutique from "../components/LogoBoutique.jsx";
import { LigneReglage } from "../components/Reglages.jsx";
import { trouverProduit } from "../data/produits.js";
import { jourLong } from "../dates.js";

export default function MonCompte() {
  const { compte, commandes, deconnecter } = useCompte();
  const { favoris } = useAchats();
  const naviguer = useNavigate();
  const { nom, telephone, photo, inscritLe } = compte;
  const enCours = commandes.filter(({ recueLe }) => !recueLe);
  const [derniere] = enCours; // la plus récente
  const nombreFavoris = favoris.filter(trouverProduit).length;

  const chiffres = [
    { nom: commandes.length > 1 ? "commandes" : "commande", valeur: commandes.length, lien: "/commandes" },
    { nom: "en cours", valeur: enCours.length, lien: "/commandes?statut=cours" },
    { nom: nombreFavoris > 1 ? "favoris" : "favori", valeur: nombreFavoris, lien: "/favoris" },
  ];

  // Les deux ensemble : sinon la page, réservée aux personnes connectées, renverrait à la connexion.
  const sortir = () => startTransition(() => {
    naviguer("/");
    deconnecter();
  });

  return (
    <>
      <EnteteRetour titre="Mon compte" panier={false} />
      <div className="reglages mon-compte">
        <div className="reglages__colonne">
          <div className="mon-compte__profil">
            <div className="cadre profil-vendeur">
              <LogoBoutique boutique={{ nom, logo: photo }} />
              <div>
                <h2 className="profil-vendeur__nom">{nom}</h2>
                <p>{telephone}{inscritLe && ` · Membre\u00a0depuis\u00a0${new Date(inscritLe).getFullYear()}`}</p>
              </div>
              <Link className="bouton-icone" to="/compte/profil" aria-label="Modifier mon profil"><Icone nom="crayon-20" /></Link>
            </div>
            <ul className="mon-compte__chiffres">
              {chiffres.map(({ nom: libelle, valeur, lien }) => (
                <li key={lien}><Link to={lien}><strong>{valeur}</strong>{libelle}</Link></li>
              ))}
            </ul>
          </div>

          {derniere && (
            <section>
              <div className="section__titre">
                <h2>Commande en cours</h2>
                <Link to={`/commandes/${derniere.numero}`} aria-label={`Suivre la commande ${derniere.numero}`}>Suivre</Link>
              </div>
              <div className="cadre mon-compte__commande">
                <Icone nom="livraison-24" />
                <div>
                  <p>{derniere.numero} · En route</p>
                  <p>Arrivée prévue {jourLong(derniere.livraisonPrevue)}</p>
                </div>
                <Badge livree={false} />
              </div>
            </section>
          )}
        </div>

        <div className="reglages__colonne">
          <ul className="cadre reglages__liste">
            <LigneReglage icone="colis" nom="Mes commandes" to="/commandes" />
            <LigneReglage icone="reglage-coeur" nom="Mes favoris" to="/favoris" />
            <LigneReglage icone="reglage-localisation" nom="Mes adresses" to="/compte/adresses" />
            <LigneReglage icone="reglage-compte" nom="Mon profil" to="/compte/profil" />
            <LigneReglage icone="reglage-notification" nom="Notifications" to="/compte/notifications" />
          </ul>
          <ul className="cadre reglages__liste">
            <LigneReglage icone="reglage-aide" nom="Besoin d'aide ?" to="/aide" />
            <LigneReglage icone="reglage-deconnexion" nom="Se déconnecter" sortie onClick={sortir} />
          </ul>
        </div>
      </div>
    </>
  );
}
