import { useRef } from "react";
import { Link, useParams } from "react-router";
import { useCompte } from "../CompteContext.jsx";
import AvisDialogue from "../components/AvisDialogue.jsx";
import Badge from "../components/Badge.jsx";
import EnteteRetour from "../components/EnteteRetour.jsx";
import Icone from "../components/Icone.jsx";
import { jourCourt, jourHeure, jourLong } from "../dates.js";
import Introuvable from "./Introuvable.jsx";

/** Suivi d'une commande. « J'ai reçu ma commande » ouvre aussitôt la popup d'avis. */
export default function Suivi() {
  const { numero } = useParams();
  const { commandes, confirmerReception } = useCompte();
  const avis = useRef(null);
  const commande = commandes.find((c) => c.numero === numero);

  if (!commande) return <Introuvable texte="Cette commande n'existe pas ou appartient à un autre compte." />;

  const { date, livraisonPrevue, recueLe } = commande;
  const boutiques = new Intl.ListFormat("fr").format(new Set(commande.articles.map((a) => a.boutique)));

  // Démonstration : sans serveur, les étapes jusqu'au livreur portent l'heure de la commande.
  const etapes = [
    { nom: "Commande confirmée", icone: "etape-valider", etat: "faite", quand: jourHeure(date) },
    { nom: "Paiement sécurisé reçu", icone: "etape-valider", etat: "faite", quand: jourHeure(date) },
    { nom: `Colis préparé par ${boutiques}`, icone: "etape-colis", etat: "faite", quand: jourHeure(date) },
    { nom: "Remis au livreur Sunu Luuma", icone: "etape-livraison", etat: recueLe ? "faite" : "active", quand: jourHeure(date) },
    recueLe
      ? { nom: "Livré", icone: "etape-valider", etat: "faite", quand: jourHeure(recueLe) }
      : { nom: "Livré", icone: "etape-livre", etat: "a-venir", quand: `Prévu ${jourCourt(livraisonPrevue)}` },
  ];

  return (
    <>
      <EnteteRetour titre="Suivi de commande" repli="/commandes" panier={false} />
      <div className="commande suivi">
        <div className="commande__choix">
          <section className="cadre suivi__statut">
            <div>
              <p className="suivi__numero">Commande {numero}</p>
              <Badge livree={Boolean(recueLe)} />
            </div>
            <h2>{recueLe ? "Commande livrée" : "En route vers vous"}</h2>
            <p>
              {recueLe
                ? `Vous avez confirmé la réception le ${jourLong(recueLe)}.`
                : `Arrivée estimée : ${jourLong(livraisonPrevue)}, entre 10\u00a0h et 13\u00a0h`}
            </p>
          </section>

          <section className="bloc">
            <h2>Historique</h2>
            <ol className="cadre chronologie">
              {etapes.map(({ nom, icone, etat, quand }) => (
                <li key={nom} className={`chronologie--${etat}`}>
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
          {!recueLe && (
            <div className="bloc">
              <div className="cadre livreur">
                <span><Icone nom="livraison" /></span>
                <div>
                  <p>Livreur Sunu Luuma · Ibrahima</p>
                  <p className="livreur__code">Code de remise à donner : {commande.codeRemise}</p>
                </div>
              </div>
            </div>
          )}
          <Link className="suivi__aide" to="/aide"><Icone nom="aide" />Un souci ? Contacter le support</Link>
          {!commande.avis && (
            <div className="barre-fixe">
              <button
                className="bouton bouton--grand"
                type="button"
                onClick={() => {
                  if (!recueLe) confirmerReception(numero);
                  avis.current.showModal();
                }}
              >
                {recueLe ? "Donner mon avis" : "J'ai reçu ma commande"}
              </button>
            </div>
          )}
        </div>
      </div>
      <AvisDialogue ref={avis} commande={commande} />
    </>
  );
}
