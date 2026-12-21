import { startTransition, useState } from "react";
import { Link, Navigate, useNavigate, useParams } from "react-router";
import { useActivite } from "../../ActiviteContext.jsx";
import Encadre from "../../components/Encadre.jsx";
import EnteteRetour from "../../components/EnteteRetour.jsx";
import Icone from "../../components/Icone.jsx";
import { compterArticles, creerCreneaux } from "../../data/commandesVendeur.js";
import { lieuDeRamassage } from "../../data/vendeur.js";
import { ajouterJours } from "../../dates.js";
import { useVendeur } from "../../VendeurContext.jsx";

const LISTE = "/vendeur/commandes";

/** Commande confirmée : le vendeur coche la préparation du colis, puis choisit comment le remettre. */
export default function PreparerCommande() {
  const { numero } = useParams();
  const naviguer = useNavigate();
  const { vendeur } = useVendeur();
  const { commandes, modifierCommande } = useActivite();
  const [idCreneau, setIdCreneau] = useState(null);
  const [erreur, setErreur] = useState("");
  const commande = commandes.find((autre) => autre.numero === numero);

  if (commande?.etat !== "preparation") return <Navigate to={commande ? `${LISTE}/${numero}` : LISTE} replace />;

  const taches = [
    `Vérifier l'état ${compterArticles(commande.articles) > 1 ? "des produits" : "du produit"}`,
    "Emballer soigneusement",
    `Coller l'étiquette ${numero} sur le colis`,
  ];
  const faites = commande.taches ?? []; // numéros des tâches cochées, gardés avec la commande
  const creneaux = creerCreneaux(lieuDeRamassage(vendeur).quartier);
  const choisi = creneaux.find(({ id }) => id === idCreneau) ?? creneaux[0];
  const relais = choisi.id === "relais";

  const cocher = (index) => {
    setErreur("");
    modifierCommande(numero, { taches: faites.includes(index) ? faites.filter((i) => i !== index) : [...faites, index] });
  };

  const valider = (evenement) => {
    evenement.preventDefault();
    if (faites.length < taches.length) {
      setErreur("Cochez les 3 étapes de préparation avant de valider.");
      evenement.currentTarget.querySelector("input[type=checkbox]:not(:checked)").focus();
      return;
    }
    startTransition(() => {
      modifierCommande(numero, {
        etat: "livraison",
        prepareeLe: Date.now(),
        ramassage: choisi.ramassage,
        livraisonPrevue: ajouterJours(choisi.ramassage.fin, 3).getTime(),
      });
      naviguer(`${LISTE}/${numero}/suivi`, { replace: true });
    });
  };

  return (
    <div className="commande-vendeur">
      <EnteteRetour titre="Préparer la commande" repli={`${LISTE}/${numero}`} panier={false} />
      <form className="commande" onSubmit={valider}>
        <div className="commande__choix">
          <p className="commande-vendeur__confirmee" role="status">
            <Icone nom="succes-22" />Commande {numero} confirmée
          </p>

          <section className="bloc">
            <div className="section__titre">
              <h2>1. Préparer le colis</h2>
              <p className="taches__compte" aria-label={`${faites.length} étapes sur ${taches.length}`}>{faites.length}/{taches.length}</p>
            </div>
            <ul className="cadre taches">
              {taches.map((tache, index) => (
                <li key={tache}>
                  <label>
                    <input type="checkbox" checked={faites.includes(index)} onChange={() => cocher(index)} />
                    <span>{tache}</span>
                  </label>
                </li>
              ))}
            </ul>
            {erreur && <p className="erreur" role="alert">{erreur}</p>}
          </section>

          <section className="bloc">
            <h2>2. Organiser la livraison</h2>
            <p className="commande-vendeur__consigne">
              Un livreur Sunu Luuma vient récupérer le colis. Choisissez un créneau :
            </p>
            {creneaux.map(({ id, titre, texte }) => (
              <label key={id} className="option option--creneau">
                <span className="option__texte">
                  <span className="option__titre">{titre}</span>
                  <span>{texte}</span>
                </span>
                <input type="radio" name="creneau" checked={id === choisi.id} onChange={() => setIdCreneau(id)} />
              </label>
            ))}
          </section>
        </div>

        <div className="commande__resume">
          <div className="bloc commande-vendeur__regles">
            <Encadre
              lignes={[{
                icone: "livraison",
                titre: "Livraison prise en charge",
                texte: "Les frais de livraison sont payés par la cliente. Remettez le colis contre le code affiché par le livreur.",
              }]}
            />
            <Link className="commande-vendeur__detail" to={`${LISTE}/${numero}`}>Revoir les articles à préparer</Link>
          </div>
          <div className="barre-fixe">
            <button className="bouton bouton--grand" type="submit">{relais ? "Valider le dépôt" : "Valider le ramassage"}</button>
          </div>
        </div>
      </form>
    </div>
  );
}
