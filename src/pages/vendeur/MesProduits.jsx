import { useState } from "react";
import { Link, useLocation } from "react-router";
import EtatProduit from "../../components/EtatProduit.jsx";
import EtatVide from "../../components/EtatVide.jsx";
import Icone from "../../components/Icone.jsx";
import { etatProduit } from "../../data/produitsVendeur.js";
import { decouper } from "../../data/rechercher.js";
import { formaterPrix } from "../../formaterPrix.js";
import { useProduitsVendeur } from "../../useProduitsVendeur.js";

// Un produit au stock faible est encore en ligne.
const FILTRES = [
  { id: "tous", nom: "Tous", etats: ["en-ligne", "stock-faible", "rupture", "brouillon"] },
  { id: "en-ligne", nom: "En ligne", etats: ["en-ligne", "stock-faible"] },
  { id: "brouillons", nom: "Brouillons", etats: ["brouillon"] },
  { id: "rupture", nom: "Rupture", etats: ["rupture"] },
];

function LigneProduit({ produit }) {
  const { id, nom, categorie, prix, quantite, photos, publie } = produit;

  return (
    <li className="ligne-produit">
      {photos[0] ? <img src={photos[0]} alt="" /> : <span className="ligne-produit__sans-photo"><Icone nom="image" /></span>}
      <div className="ligne-produit__texte">
        <p className="ligne-produit__nom"><Link to={`/vendeur/produits/${id}`}>{nom}</Link></p>
        <p className="ligne-produit__categorie">{categorie}</p>
        <p className="ligne-produit__prix">{prix ? formaterPrix(prix) : "Prix à définir"}</p>
        <p className="ligne-produit__etat">
          <EtatProduit produit={produit} />
          <span>{publie ? `${quantite} en stock` : "Non publié"}</span>
        </p>
      </div>
      <Icone nom="modifier" />
    </li>
  );
}

export default function MesProduits() {
  const { state } = useLocation();
  const { produits, retirerExemples } = useProduitsVendeur();
  const [idFiltre, setIdFiltre] = useState("tous");
  const [recherche, setRecherche] = useState("");

  const dansFiltre = ({ etats }) => produits.filter((produit) => etats.includes(etatProduit(produit).id));
  const mots = decouper(recherche);
  const affiches = dansFiltre(FILTRES.find(({ id }) => id === idFiltre)).filter(({ nom, categorie }) => {
    const texte = decouper(`${nom} ${categorie}`);
    return mots.every((mot) => texte.some((autre) => autre.startsWith(mot)));
  });

  return (
    <div className="mes-produits">
      <h1 className="masque">Mes produits</h1>
      {state?.message && <p className="message" role="status">{state.message}</p>}

      <div className="mes-produits__outils">
        <label className="champ-recherche champ-recherche--sobre">
          <span className="recherche__icone"><Icone nom="recherche" /></span>
          <input
            type="search" placeholder="Rechercher un produit" aria-label="Rechercher un produit"
            value={recherche} onChange={(evenement) => setRecherche(evenement.target.value)}
          />
        </label>
        <div className="barre-fixe">
          <Link className="bouton bouton--grand" to="/vendeur/produits/nouveau">Ajouter un produit</Link>
        </div>
      </div>

      <div className="puces puces--defilement defilement" role="group" aria-label="Filtrer les produits">
        {FILTRES.map((filtre) => (
          <button
            key={filtre.id} className="puce" type="button"
            aria-pressed={filtre.id === idFiltre} onClick={() => setIdFiltre(filtre.id)}
          >
            {filtre.nom} ({dansFiltre(filtre).length})
          </button>
        ))}
      </div>

      {affiches.length > 0 && (
        <ul className="lignes-produits">
          {affiches.map((produit) => <LigneProduit key={produit.id} produit={produit} />)}
        </ul>
      )}
      {!produits.length && (
        <EtatVide icone="image" titre="Aucun produit pour l'instant" texte="Ajoutez votre premier produit pour ouvrir votre vitrine." />
      )}
      {produits.length > 0 && !affiches.length && (
        <p className="liste__vide" role="status">Aucun produit ne correspond.</p>
      )}

      {produits.some(({ exemple }) => exemple) && (
        <p className="mes-produits__exemple">
          Cette liste contient des produits d'exemple.{" "}
          <button type="button" onClick={retirerExemples}>Les retirer</button>
        </p>
      )}
    </div>
  );
}
