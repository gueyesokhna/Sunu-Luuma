import { Link, Navigate, useParams } from "react-router";
import { useActivite } from "../../ActiviteContext.jsx";
import BadgeCommande from "../../components/BadgeCommande.jsx";
import EnteteRetour from "../../components/EnteteRetour.jsx";
import Icone from "../../components/Icone.jsx";
import { calculerGain, suivreColis } from "../../data/commandesVendeur.js";
import { moyenDeVersement } from "../../data/vendeur.js";
import { jourCourt, jourHeure, jourLong } from "../../dates.js";
import { formaterPrix } from "../../formaterPrix.js";
import { useVendeur } from "../../VendeurContext.jsx";

const LISTE = "/vendeur/commandes";

/** Suivi d'une commande préparée, jusqu'au versement. */
export default function SuiviVendeur() {
  const { numero } = useParams();
  const { vendeur } = useVendeur();
  const { commandes } = useActivite();
  const commande = commandes.find((autre) => autre.numero === numero);

  if (!commande?.ramassage) return <Navigate to={commande ? `${LISTE}/${numero}` : LISTE} replace />;

  const { etat, cliente, quartier, articles, confirmeeLe, prepareeLe, livraisonPrevue, livreeLe } = commande;
  const { titre, remise, attente } = suivreColis(commande);
  const versement = moyenDeVersement(vendeur);
  const net = formaterPrix(calculerGain(articles).net);

  const etapes = [
    { nom: "Commande confirmée", icone: "etape-valider", etat: "faite", quand: jourHeure(confirmeeLe) },
    { nom: "Colis préparé", icone: "etape-colis", etat: "faite", quand: jourHeure(prepareeLe) },
    { nom: "Récupéré par le livreur", icone: "etape-livraison", etat: livreeLe ? "faite" : "active", quand: remise ? jourHeure(remise) : attente },
    livreeLe
      ? { nom: "Livré à la cliente", icone: "etape-valider", etat: "faite", quand: jourHeure(livreeLe) }
      : { nom: "Livré à la cliente", icone: "etape-livre", etat: "a-venir", quand: `Prévu ${jourCourt(livraisonPrevue)}` },
    livreeLe
      ? { nom: `Paiement versé sur ${versement.moyen}`, icone: "etape-valider", etat: "faite", quand: jourHeure(livreeLe) }
      : { nom: `Paiement versé sur ${versement.moyen}`, icone: "etape-portefeuille", etat: "a-venir", quand: "Après confirmation de réception" },
  ];

  return (
    <div className="commande-vendeur">
      <EnteteRetour titre={`Suivi ${numero}`} repli={LISTE} panier={false} />
      <div className="commande suivi">
        <div className="commande__choix">
          <section className="cadre suivi__statut">
            <div>
              <p className="suivi__numero">{cliente} · {quartier}</p>
              <BadgeCommande etat={etat} />
            </div>
            <h2>{titre}</h2>
            <p>{livreeLe ? `Livrée ${jourLong(livreeLe)}` : `Livraison prévue ${jourLong(livraisonPrevue)}`}</p>
          </section>

          <section className="bloc">
            <h2>Étapes</h2>
            <ol className="cadre chronologie">
              {etapes.map(({ nom, icone, etat: etatEtape, quand }) => (
                <li key={nom} className={`chronologie--${etatEtape}`}>
                  <span className="chronologie__pastille"><Icone nom={icone} /></span>
                  <div>
                    <p>{nom}</p>
                    <p className="chronologie__date">{quand}</p>
                  </div>
                </li>
              ))}
            </ol>
          </section>
        </div>

        <div className="commande__resume">
          <div className="bloc commande-vendeur__regles">
            <div className="a-venir">
              <Icone nom="portefeuille-24" />
              <div>
                <p>{net} {livreeLe ? "versés" : "en attente"}</p>
                <p>
                  {livreeLe
                    ? `Sur ${versement.moyen} · ${versement.numero}, le ${jourLong(livreeLe)}.`
                    : `Versé sur ${versement.moyen} · ${versement.numero} dès la réception confirmée.`}
                </p>
              </div>
            </div>
            <Link className="commande-vendeur__detail" to={`${LISTE}/${numero}`}>Voir le détail de la commande</Link>
          </div>
          <div className="commande-vendeur__fin">
            <Link className="bouton bouton--secondaire bouton--grand" to="/vendeur/ventes">Consulter mes ventes</Link>
          </div>
        </div>
      </div>
    </div>
  );
}
