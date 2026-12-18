import { useState } from "react";
import { Link } from "react-router";
import { useAchats } from "../AchatsContext.jsx";
import Encadre from "../components/Encadre.jsx";
import EnteteRetour from "../components/EnteteRetour.jsx";
import EtatVide from "../components/EtatVide.jsx";
import Icone from "../components/Icone.jsx";
import Montants from "../components/Montants.jsx";
import Selecteur from "../components/Selecteur.jsx";
import { CODES_PROMO } from "../data/catalogue.js";
import { formaterPrix } from "../formaterPrix.js";

function Article({ produit, quantite }) {
  const { changerQuantite, retirerDuPanier } = useAchats();
  const { id, nom, boutique, prix, image, stock } = produit;
  const quantites = Array.from({ length: stock }, (_, i) => ({ id: i + 1, nom: i + 1 }));

  return (
    <li className="article">
      <img src={image} alt="" width="84" height="84" />
      <div className="article__details">
        <div className="article__haut">
          <h2><Link to={`/produits/${id}`}>{nom}</Link></h2>
          <button type="button" aria-label={`Retirer ${nom} du panier`} onClick={() => retirerDuPanier(id)}>
            <Icone nom="poubelle" />
          </button>
        </div>
        <p className="article__boutique">{boutique}</p>
        <div className="article__bas">
          <p>{formaterPrix(prix)}</p>
          <Selecteur
            className="quantite"
            etiquette={`Quantité de ${nom}`}
            valeur={quantite}
            options={quantites}
            onChange={(valeur) => changerQuantite(id, Number(valeur))}
          >
            <span>Qté</span>{quantite}<Icone nom="chevron-tri" />
          </Selecteur>
        </div>
      </div>
    </li>
  );
}

function CodePromo() {
  const { codePromo, setCodePromo } = useAchats();
  const [erreur, setErreur] = useState(false);

  if (codePromo in CODES_PROMO) {
    return (
      <div className="promo__note promo__note--valide" role="status">
        <p>Code <strong>{codePromo}</strong> appliqué · −{CODES_PROMO[codePromo] * 100}&nbsp;%</p>
        <button type="button" onClick={() => setCodePromo("")}>Retirer</button>
      </div>
    );
  }

  const appliquer = (evenement) => {
    evenement.preventDefault();
    const code = new FormData(evenement.currentTarget).get("code").trim().toUpperCase();
    if (Object.hasOwn(CODES_PROMO, code)) setCodePromo(code);
    else setErreur(true);
  };

  return (
    <form className="promo" onSubmit={appliquer}>
      <label htmlFor="code-promo">Code promo</label>
      <div className="promo__champ">
        <input
          id="code-promo"
          name="code"
          placeholder="Entrez votre code"
          autoComplete="off"
          autoCapitalize="characters"
          aria-invalid={erreur}
          aria-describedby={erreur ? "erreur-promo" : undefined}
          onChange={() => setErreur(false)}
        />
        <button className="bouton bouton--secondaire" type="submit">Appliquer</button>
      </div>
      {erreur && <p className="erreur" id="erreur-promo" role="alert">Ce code n'est pas valide.</p>}
      <p className="promo__note">
        <span>Code disponible : <strong>BIENVENUE10</strong> · −10&nbsp;% sur votre 1re commande</span>
      </p>
    </form>
  );
}

export default function Panier() {
  const { articles, nombreArticles, montants } = useAchats();

  if (!articles.length) {
    return (
      <>
        <EnteteRetour titre="Mon panier" panier={false} />
        <EtatVide
          className="etat-vide--panier"
          icone="panier-52"
          titre="Votre panier est vide"
          texte="Parcourez les vitrines de nos entrepreneures et ajoutez vos coups de cœur."
        >
          <div className="etat-vide__actions">
            <Link className="bouton bouton--grand" to="/">Découvrir les produits</Link>
            <Link className="bouton bouton--secondaire bouton--grand" to="/categories">Voir les catégories</Link>
          </div>
        </EtatVide>
      </>
    );
  }

  return (
    <>
      <EnteteRetour titre="Mon panier" panier={false} />
      <div className="panier">
        <ul className="panier__articles">
          {articles.map((article) => <Article key={article.produit.id} {...article} />)}
        </ul>

        <div className="panier__recap">
          <CodePromo />

          <Montants
            libelleSousTotal={`Sous-total · ${nombreArticles} article${nombreArticles > 1 ? "s" : ""}`}
            libelleTotal="Total"
          >
            <p>
              Zone de livraison choisie à l'étape suivante : Dakar Centre 2&nbsp;500&nbsp;F · Dakar
              Banlieue 1&nbsp;500&nbsp;F · Hors Dakar dès 3&nbsp;000&nbsp;F.
            </p>
          </Montants>
          <Encadre
            lignes={[{
              icone: "bouclier",
              titre: "Paiement sécurisé",
              texte: "Votre argent est conservé par Sunu Luuma jusqu'à la livraison.",
            }]}
          />

          <div className="barre-fixe barre-fixe--panier">
            <p className="barre-fixe__total">Total, livraison incluse<strong>{formaterPrix(montants.total)}</strong></p>
            <Link className="bouton bouton--grand" to="/commande">Valider la commande</Link>
          </div>
        </div>
      </div>
    </>
  );
}
