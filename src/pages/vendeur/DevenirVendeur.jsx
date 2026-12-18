import { Link } from "react-router";
import Encadre from "../../components/Encadre.jsx";
import EnteteRetour from "../../components/EnteteRetour.jsx";
import Icone from "../../components/Icone.jsx";
import { useVendeur } from "../../VendeurContext.jsx";

const ETAPES = [
  { icone: "compte-22", titre: "Créez votre compte vendeur", texte: "Numéro de téléphone vérifié par SMS." },
  { icone: "boutiques", titre: "Personnalisez votre vitrine", texte: "Logo, description et catégories." },
  { icone: "image", titre: "Publiez vos produits", texte: "Photos, prix et stock en quelques clics." },
  { icone: "portefeuille-22", titre: "Recevez vos paiements", texte: "Versés sur Wave ou Orange Money après chaque livraison." },
];

const CONDITIONS = [
  { icone: "etiquette", titre: "Inscription gratuite", texte: "Une commission de 10 % seulement sur chaque vente réalisée." },
  { icone: "bouclier", titre: "Ventes sécurisées", texte: "Toutes les commandes et paiements passent par la plateforme." },
];

export default function DevenirVendeur() {
  const { vendeur } = useVendeur();

  return (
    <div className="vendre">
      <EnteteRetour titre="Vendre sur Sunu Luuma" balise="p" panier={false} />
      <section className="vendre__accroche">
        <img className="vendre__photo" src="/assets/images/vendeur.jpg" alt="" />
        <div className="vendre__texte">
          <p className="vendre__etiquette">À chacun sa vitrine</p>
          <h1>Ouvrez votre boutique en ligne en quelques clics&nbsp;!</h1>
          <p>
            Présentez vos produits à des milliers de clientes au Sénégal. Sunu Luuma s'occupe du paiement et de la
            livraison.
          </p>
          <div className="barre-fixe">
            <Link className="bouton bouton--grand" to={vendeur ? "/vendeur" : "/vendeur/inscription"}>
              {vendeur ? "Accéder à mon espace vendeur" : "Créer mon compte vendeur"}
            </Link>
          </div>
          {!vendeur && (
            <p className="vendre__connexion">Déjà vendeur ? <Link to="/vendeur/connexion">Se connecter</Link></p>
          )}
        </div>
      </section>

      <section className="vendre__etapes">
        <h2>Comment ça marche ?</h2>
        <ol>
          {ETAPES.map(({ icone, titre, texte }, index) => (
            <li key={titre}>
              <span><Icone nom={icone} /></span>
              <div>
                <h3>{index + 1}. {titre}</h3>
                <p>{texte}</p>
              </div>
            </li>
          ))}
        </ol>
      </section>

      <section className="vendre__conditions" aria-label="Conditions"><Encadre lignes={CONDITIONS} /></section>
    </div>
  );
}
