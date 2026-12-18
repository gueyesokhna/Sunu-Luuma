import { startTransition, useRef } from "react";
import { Link, Navigate, useNavigate, useParams } from "react-router";
import { useActivite } from "../../ActiviteContext.jsx";
import BadgeCommande from "../../components/BadgeCommande.jsx";
import Encadre from "../../components/Encadre.jsx";
import EnteteRetour from "../../components/EnteteRetour.jsx";
import Icone from "../../components/Icone.jsx";
import Panneau from "../../components/Panneau.jsx";
import { calculerGain, compterArticles, delaiRestant, ETATS, heureLimite } from "../../data/commandesVendeur.js";
import { jourEtHeure } from "../../dates.js";
import { formaterPrix, formaterPrixCourt } from "../../formaterPrix.js";

const LISTE = "/vendeur/commandes";

const REGLES = [
  {
    icone: "bouclier",
    titre: "Paiement déjà sécurisé",
    texte: "La cliente a payé. Vous serez payée après la livraison.",
  },
  {
    icone: "aide",
    titre: "Échanges via Sunu Luuma",
    texte: "Une question sur la commande ? Passez par le support\u00a0: les coordonnées de la cliente restent protégées.",
  },
];

/** Commande reçue : ce qu'il faut préparer et ce qu'elle rapporte. Se confirme ou se refuse ici. */
export default function DetailCommande() {
  const { numero } = useParams();
  const naviguer = useNavigate();
  const { commandes, modifierCommande } = useActivite();
  const refus = useRef(null);
  const commande = commandes.find((autre) => autre.numero === numero);

  if (!commande) return <Navigate to={LISTE} replace />;

  const { etat, date, cliente, quartier, articles } = commande;
  const { brut, commission, net } = calculerGain(articles);
  const pluriel = compterArticles(articles) > 1 ? "s" : "";
  const refusee = etat === "refusee";

  // L'état et la page changent ensemble : pas d'écran intermédiaire.
  const passerA = (changements, page, options) => startTransition(() => {
    modifierCommande(numero, changements);
    naviguer(page, options);
  });

  return (
    <div className="commande-vendeur">
      <EnteteRetour titre={`Commande ${numero}`} repli={LISTE} panier={false} />
      <div className="commande">
        <div className="commande__choix">
          <div className="cadre commande-vendeur__statut">
            <div>
              <p>Reçue le {jourEtHeure(date)}</p>
              <BadgeCommande etat={etat} />
            </div>
            {etat === "nouvelle" && (
              <p className="commande-vendeur__delai"><Icone nom="horloge-18" />{delaiRestant(heureLimite(date))}</p>
            )}
          </div>

          <section className="bloc">
            <h2>Cliente</h2>
            <div className="cadre cliente">
              <span aria-hidden="true">{cliente[0]}</span>
              <div>
                <p>{cliente}</p>
                <p>Livraison à {quartier}, Dakar</p>
              </div>
            </div>
          </section>

          <section className="bloc">
            <h2>Article{pluriel} {etat === "nouvelle" || etat === "preparation" ? "à préparer" : `commandé${pluriel}`}</h2>
            <ul className="lignes cadre">
              {articles.map(({ id, nom, image, prix, quantite, reference }) => (
                <li key={id}>
                  <img src={image} alt="" width="64" height="64" />
                  <div className="lignes__texte">
                    <p>{nom}</p>
                    <p className="lignes__quantite">Quantité : {quantite} · <span className="reference">Réf. {reference}</span></p>
                  </div>
                  <p className="lignes__prix">{formaterPrixCourt(prix * quantite)}</p>
                </li>
              ))}
            </ul>
          </section>
        </div>

        <div className="commande__resume">
          <div className="bloc">
            <dl className="montants">
              <div><dt>Montant de la vente</dt><dd>{formaterPrix(brut)}</dd></div>
              {refusee
                ? <div className="montants__total"><dt>Remboursé à la cliente</dt><dd>{formaterPrix(brut)}</dd></div>
                : (
                  <>
                    <div><dt>Commission Sunu Luuma (10&nbsp;%)</dt><dd>−&nbsp;{formaterPrix(commission)}</dd></div>
                    <div className="montants__total montants__net">
                      <dt>Vous {etat === "livree" ? "avez reçu" : "recevrez"}</dt><dd>{formaterPrix(net)}</dd>
                    </div>
                  </>
                )}
            </dl>
          </div>
          <div className="bloc commande-vendeur__regles"><Encadre lignes={refusee ? REGLES.slice(1) : REGLES} /></div>

          {etat === "nouvelle" && (
            <div className="barre-fixe barre-fixe--duo">
              <button className="bouton bouton--secondaire bouton--grand" type="button" onClick={() => refus.current.showModal()}>
                Refuser
              </button>
              <button
                className="bouton bouton--grand" type="button"
                onClick={() => passerA({ etat: "preparation", confirmeeLe: Date.now() }, `${LISTE}/${numero}/preparation`)}
              >
                Confirmer la commande
              </button>
            </div>
          )}
          {ETATS[etat].page && (
            <div className="barre-fixe">
              <Link className="bouton bouton--grand" to={`${LISTE}/${numero}${ETATS[etat].page}`}>
                {etat === "preparation" ? "Préparer la commande" : "Suivre la commande"}
              </Link>
            </div>
          )}
        </div>
      </div>

      <Panneau ref={refus} titre="Refuser cette commande ?" className="panneau--texte">
        <p>La cliente sera remboursée de {formaterPrix(brut)}. Cette action est définitive.</p>
        <div className="pile">
          <button
            className="bouton bouton--grand" type="button"
            onClick={() => passerA(
              { etat: "refusee" }, LISTE, { replace: true, state: { message: `La commande ${numero} a été refusée.` } },
            )}
          >
            Refuser la commande
          </button>
          <button className="bouton bouton--texte bouton--grand" type="button" onClick={() => refus.current.close()}>
            Annuler
          </button>
        </div>
      </Panneau>
    </div>
  );
}
