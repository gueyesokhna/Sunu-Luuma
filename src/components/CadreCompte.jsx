import EnteteRetour from "./EnteteRetour.jsx";
import Icone from "./Icone.jsx";

const ACHETEUR = {
  photo: "/assets/images/inscription.jpg",
  promesses: [
    { icone: "bouclier", titre: "Paiement protégé", texte: "Le vendeur est payé après la réception de votre colis." },
    { icone: "livraison", titre: "Commande suivie", texte: "Vous suivez chaque étape jusqu'à la livraison." },
    { icone: "retour-garanti", titre: "Retour garanti 7 jours", texte: "Remboursement si le produit n'est pas conforme." },
  ],
};

const VENDEUR = {
  photo: "/assets/images/vendeur.jpg",
  promesses: [
    { icone: "etiquette", titre: "Inscription gratuite", texte: "Une commission de 10 % seulement sur chaque vente réalisée." },
    { icone: "bouclier", titre: "Ventes sécurisées", texte: "Commandes et paiements passent par la plateforme." },
    { icone: "portefeuille-22", titre: "Paiements mobiles", texte: "Versés sur Wave ou Orange Money après chaque livraison." },
  ],
};

/**
 * Mise en page commune aux connexions et inscriptions.
 * Mobile : maquette Figma (photo seulement si `photoMobile`). Tablette : carte avec photo en haut.
 * Ordinateur : photo et promesses à gauche, formulaire à droite.
 */
export default function CadreCompte({ titre, photoMobile = false, vendeur = false, repli, children }) {
  const { photo, promesses } = vendeur ? VENDEUR : ACHETEUR;

  return (
    <>
      <EnteteRetour titre={titre} balise="p" repli={repli} panier={false} />
      <div className={`compte ${photoMobile ? "compte--photo" : ""} ${vendeur ? "compte--vendeur" : ""}`}>
        <div className="compte__visuel">
          <img className="compte__photo" src={photo} alt="" loading="lazy" />
          <ul className="compte__promesses">
            {promesses.map(({ icone, titre: nom, texte }) => (
              <li key={icone}>
                <span><Icone nom={icone} /></span>
                <div>
                  <p className="compte__promesse">{nom}</p>
                  <p>{texte}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
        <div className="compte__corps">{children}</div>
      </div>
    </>
  );
}
