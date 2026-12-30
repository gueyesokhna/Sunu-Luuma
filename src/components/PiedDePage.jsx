import { useId, useState } from "react";
import { Link, useLocation } from "react-router";
import { HORAIRES_SUPPORT, messageWhatsApp, TELEPHONE_SUPPORT } from "../data/support.js";
import Icone from "./Icone.jsx";

const TELEPHONE = (
  <>
    Appel : <a href={`tel:${TELEPHONE_SUPPORT.lien}`}>{TELEPHONE_SUPPORT.affiche}</a>
    {" · "}
    <a href={messageWhatsApp("Bonjour, j'ai besoin d'aide.")} target="_blank" rel="noreferrer">WhatsApp</a>
  </>
);

const CLIENT = {
  phrase: "Commande, paiement et suivi passent uniquement par Sunu Luuma.",
  liens: [
    { nom: "Besoin d'aide ?", lien: "/aide" },
    { nom: "Vendre sur Sunu Luuma", lien: "/devenir-vendeur" },
  ],
  blocs: [
    {
      titre: "Informations légales",
      lignes: [
        "Conditions générales de vente",
        "Politique de confidentialité",
        "Retour garanti : échange ou remboursement si le produit ne correspond pas",
        "Mentions légales",
      ],
    },
    {
      titre: "Contact",
      lignes: ["Service client Sunu Luuma", TELEPHONE, HORAIRES_SUPPORT, "Pour une commande, passez par « Mes commandes »."],
    },
  ],
  mention: "© 2026 Sunu Luuma · Paiement 100 % sécurisé via la plateforme",
};

const VENDEUR = {
  phrase: "Commandes, paiements et versements passent uniquement par Sunu Luuma.",
  liens: [{ nom: "Aide vendeur", lien: "/aide" }],
  blocs: [
    {
      titre: "Commission et versements",
      lignes: [
        "Commission de 10 % prélevée sur chaque vente",
        "Versement sur Wave ou Orange Money après chaque livraison confirmée",
        "Inscription et publication des produits gratuites",
      ],
    },
    {
      titre: "Informations légales",
      lignes: ["Conditions générales vendeur", "Politique de confidentialité", "Mentions légales"],
    },
    { titre: "Contact", lignes: ["Service vendeurs Sunu Luuma", TELEPHONE, HORAIRES_SUPPORT] },
  ],
  mention: "© 2026 Sunu Luuma · Espace vendeur · Commission de 10 % par vente",
};

// Accordéon sur mobile ; colonne toujours dépliée sur ordinateur (CSS).
function Accordeon({ titre, lignes, ouvert, onBasculer }) {
  const id = useId();
  return (
    <div className="pied__bloc">
      <h2 className="pied__titre">{titre}</h2>
      <button className="pied__ligne" type="button" aria-expanded={ouvert} aria-controls={id} onClick={onBasculer}>
        {titre}
        <Icone nom="chevron-bas" />
      </button>
      <ul className={`pied__contenu ${ouvert ? "est-ouvert" : ""}`} id={id}>
        {lignes.map((ligne, index) => <li key={index}>{ligne}</li>)}
      </ul>
    </div>
  );
}

export default function PiedDePage({ vendeur = false }) {
  const [ouvert, setOuvert] = useState(null); // un seul accordéon ouvert à la fois
  const { pathname } = useLocation();
  const { phrase, liens, blocs, mention } = vendeur ? VENDEUR : CLIENT;

  return (
    <footer className={`pied ${vendeur ? "pied--vendeur" : ""}`}>
      <div className="pied__marque">
        <div className="pied__logo"><Icone nom="logo-pied" alt="Sunu Luuma" /></div>
        <p>{phrase}</p>
      </div>
      <div className="pied__liens">
        {liens.map(({ nom, lien }) => (
          <Link key={lien} className="pied__ligne" to={lien} onClick={() => lien === pathname && window.scrollTo({ top: 0, behavior: "smooth" })}>
            {nom}<Icone nom="chevron-lien" className="pied__chevron--lien" />
          </Link>
        ))}
      </div>
      {blocs.map((bloc) => (
        <Accordeon
          key={bloc.titre}
          {...bloc}
          ouvert={ouvert === bloc.titre}
          onBasculer={() => setOuvert((actuel) => (actuel === bloc.titre ? null : bloc.titre))}
        />
      ))}
      <p className="pied__mention">{mention}</p>
    </footer>
  );
}
