import { useRef, useState } from "react";
import { Link, useParams } from "react-router";
import BoutonFavori from "../components/BoutonFavori.jsx";
import Encadre from "../components/Encadre.jsx";
import EnteteRetour from "../components/EnteteRetour.jsx";
import Icone from "../components/Icone.jsx";
import { BOUTIQUES } from "../data/catalogue.js";
import { trouverProduit } from "../data/produits.js";
import { formaterPrix } from "../formaterPrix.js";
import { useAjoutPanier } from "../useAjoutPanier.js";
import Introuvable from "./Introuvable.jsx";

const GARANTIES = [
  { icone: "bouclier", titre: "Paiement sécurisé via Sunu Luuma", texte: "Le vendeur est payé après la livraison." },
  { icone: "retour-garanti", titre: "Retour garanti", texte: "Signalez un problème à la réception." },
  { icone: "livraison", titre: "Livraison suivie", texte: "Suivez votre colis étape par étape." },
];

function BoutonPartager({ nom }) {
  const [copie, setCopie] = useState(false);

  // Menu de partage du téléphone ; à défaut, copie du lien.
  const partager = async () => {
    const url = window.location.href;
    try {
      if (navigator.share) {
        await navigator.share({ title: nom, url });
      } else {
        await navigator.clipboard.writeText(url);
        setCopie(true);
        setTimeout(() => setCopie(false), 2000);
      }
    } catch {
      // Partage annulé : rien à faire.
    }
  };

  return (
    <>
      <button className="fiche__partager" type="button" aria-label="Partager ce produit" onClick={partager}>
        <Icone nom="partager" />
      </button>
      <span className="fiche__copie" role="status">{copie && "Lien copié"}</span>
    </>
  );
}

function Fiche({ produit }) {
  const { id, nom, prix, image, note, avis, stock, description, questions } = produit;
  const boutique = BOUTIQUES.find((b) => b.nom === produit.boutique);
  const { ajoute, epuise, ajouter } = useAjoutPanier(produit);
  const blocQuestions = useRef(null);

  return (
    <article className="fiche">
      <div className="fiche__galerie">
        <img className="fiche__photo" src={image} alt={nom} />
        <BoutonFavori produit={produit} />
        <BoutonPartager nom={nom} />
      </div>

      <div className="fiche__infos">
        <div className="fiche__boutique">
          <span><img src={boutique.image} alt="" width="20" height="20" />{boutique.nom}</span>
          <Link to={`/boutiques/${boutique.id}`}>Voir la boutique</Link>
        </div>
        <h1 className="fiche__nom">{nom}</h1>
        <button
          className="fiche__note"
          type="button"
          aria-label={`Note ${note} sur 5, ${avis} avis. Voir les questions`}
          onClick={() => {
            blocQuestions.current.scrollIntoView({ behavior: "smooth" });
          }}
        >
          <span className="fiche__etoiles">{[1, 2, 3, 4, 5].map((n) => <Icone key={n} nom="etoile" />)}</span>
          {note} · {avis} avis
        </button>
        <div className="fiche__prix">
          <p>{formaterPrix(prix)}</p>
          <p className="fiche__stock">En stock · {stock} disponible{stock > 1 ? "s" : ""}</p>
        </div>
        <div className="barre-fixe">
          <button
            className={`bouton fiche__ajouter ${ajoute ? "est-ajoute" : ""}`}
            type="button"
            disabled={epuise && !ajoute}
            onClick={ajouter}
          >
            <Icone nom={ajoute ? "valider" : "panier-20"} />
            {ajoute ? "Ajouté au panier" : epuise ? "Tout le stock est dans votre panier" : "Ajouter au panier"}
          </button>
        </div>
      </div>

      <div className="fiche__details">
        <section className="fiche__bloc">
          <h2>Description</h2>
          <p>{description}</p>
          <Encadre lignes={GARANTIES} />
        </section>

        <section className="fiche__bloc fiche__bloc--questions" ref={blocQuestions}>
          <div className="section__titre">
            <h2>Questions ({questions.length})</h2>
            <Link to={`/produits/${id}/questions`}>Tout voir</Link>
          </div>
          {questions.map(({ question, reponse }) => (
            <div className="question" key={question}>
              <h3>{question}</h3>
              <p>{reponse}</p>
              <p className="question__source">Réponse de {boutique.nom} · vérifiée par Sunu Luuma</p>
            </div>
          ))}
          <p className="fiche__moderation">Les questions sont modérées par Sunu Luuma avant publication.</p>
          <Link className="bouton bouton--secondaire bouton--grand" to={`/produits/${id}/question`}>Poser une question</Link>
        </section>

        <Link className="fiche__aide" to="/aide">
          <Icone nom="aide" />Besoin d'aide ? Contactez le support Sunu Luuma
        </Link>
      </div>
    </article>
  );
}

export default function Produit() {
  const produit = trouverProduit(useParams().id);
  if (!produit) return <Introuvable texte="Ce produit n'existe pas ou n'est plus en vente." />;

  return (
    <>
      <EnteteRetour titre="Détail du produit" balise="p" repli={`/categories/${produit.rayon}`} />
      <Fiche key={produit.id} produit={produit} />
    </>
  );
}
