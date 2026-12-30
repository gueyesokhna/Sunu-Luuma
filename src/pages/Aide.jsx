import { Link, useSearchParams } from "react-router";
import { useCompte } from "../CompteContext.jsx";
import EnteteRetour from "../components/EnteteRetour.jsx";
import Icone from "../components/Icone.jsx";
import { HORAIRES_SUPPORT, messageWhatsApp, QUESTIONS, TELEPHONE_SUPPORT } from "../data/support.js";
import { useVendeur } from "../VendeurContext.jsx";

/** Aide et support. `?commande=` : commande pour laquelle la personne demande de l'aide. */
export default function Aide() {
  const { compte, commandes } = useCompte();
  const { vendeur } = useVendeur();
  const [parametres] = useSearchParams();
  const commande = commandes.find(({ numero }) => numero === parametres.get("commande"));

  return (
    <>
      <EnteteRetour titre="Aide et support" balise="p" />
      <div className="aide">
        <div className="aide__intro">
          <h1>Comment pouvons-nous vous aider ?</h1>
          <p>Les réponses aux questions les plus posées. Touchez une question pour lire la réponse.</p>
        </div>

        <div className="aide__questions">
          {QUESTIONS.map(({ question, reponse }, index) => (
            <details key={question} open={index === 0}>
              <summary>{question}<Icone nom="chevron-24" /></summary>
              <p>{reponse}</p>
            </details>
          ))}
        </div>

        <section className="aide__support">
          {commande ? (
            <>
              <h2>Votre commande {commande.numero}</h2>
              <p>Le support Sunu Luuma répond {HORAIRES_SUPPORT}. Donnez-lui ce numéro de commande pour une aide plus rapide.</p>
              <a className="bouton bouton--grand" href={`tel:${TELEPHONE_SUPPORT.lien}`}>Appeler le {TELEPHONE_SUPPORT.affiche}</a>
              <a
                className="bouton bouton--secondaire bouton--grand"
                href={messageWhatsApp(`Bonjour, j'ai besoin d'aide pour la commande ${commande.numero}.`)}
                target="_blank"
                rel="noreferrer"
              >
                Écrire sur WhatsApp
              </a>
            </>
          ) : (
            <>
              <h2>Une question sur une commande ?</h2>
              <p>Le support Sunu Luuma répond {HORAIRES_SUPPORT}. Choisissez la commande concernée pour une aide plus rapide.</p>
              <Link className="bouton bouton--grand" to={vendeur && !compte ? "/vendeur/commandes" : "/commandes"}>
                Choisir la commande concernée
              </Link>
            </>
          )}
        </section>
      </div>
    </>
  );
}
