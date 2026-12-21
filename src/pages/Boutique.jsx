import { useState } from "react";
import { useParams } from "react-router";
import CarteProduit from "../components/CarteProduit.jsx";
import Encadre from "../components/Encadre.jsx";
import EnteteRetour from "../components/EnteteRetour.jsx";
import Icone from "../components/Icone.jsx";
import LogoBoutique from "../components/LogoBoutique.jsx";
import { trouverBoutique } from "../data/boutiques.js";
import { formaterPrix } from "../formaterPrix.js";
import { useVendeur } from "../VendeurContext.jsx";
import Introuvable from "./Introuvable.jsx";

const PROTECTION = [{
  icone: "bouclier",
  titre: "Achats protégés par Sunu Luuma",
  texte: "Commande, paiement et suivi se font sur la plateforme. En cas de souci, le support vous répond.",
}];

/** Carte d'un produit pas encore en vente sur le site : ni lien, ni bouton. */
function CarteApercu({ produit: { nom, prix, image, quantite }, boutique }) {
  return (
    <article className="carte">
      <img className="carte__visuel" src={image} alt="" loading="lazy" />
      <h3 className="carte__nom">{nom}</h3>
      <p className="carte__boutique"><Icone nom="boutique" />{boutique}</p>
      <p className="carte__prix">{formaterPrix(prix)}</p>
      {!quantite && <p className="vitrine__rupture">Rupture de stock</p>}
    </article>
  );
}

function Vitrine({ boutique }) {
  const { nom, banniere, description, note, avis, lieu, chiffres, produits, apercu, visible, etat } = boutique;
  const [groupe, setGroupe] = useState("");
  const groupes = [...new Set(produits.flatMap((produit) => produit.groupes))];
  const affiches = produits.filter((produit) => !groupe || produit.groupes.includes(groupe));

  return (
    <div className="vitrine">
      {apercu && <p className="vitrine__apercu">Aperçu de la vitrine : l'achat n'est pas encore possible dans cette boutique.</p>}
      {banniere ? <img className="vitrine__banniere" src={banniere} alt="" /> : <div className="vitrine__banniere" />}
      <div className="vitrine__identite">
        <LogoBoutique boutique={boutique} />
        <div className="vitrine__texte">
          <div className="vitrine__nom">
            <h1>{nom}</h1>
            {!apercu && <Icone nom="verifie-20" alt="Boutique vérifiée" />}
          </div>
          {description && <p>{description}</p>}
          <ul className="vitrine__meta">
            {note && <li><Icone nom="etoile" />{note} ({avis} avis)</li>}
            {lieu && <li><Icone nom="localisation-16" />{lieu}</li>}
            {visible && <li><Icone nom="colis-16" />{produits.length} produit{produits.length > 1 ? "s" : ""}</li>}
          </ul>
        </div>
        {chiffres && (
          <dl className="vitrine__chiffres">
            {["ventes", "avis positifs", "préparation"].map((libelle, index) => (
              <div className="cadre" key={libelle}><dt>{libelle}</dt><dd>{chiffres[index]}</dd></div>
            ))}
          </dl>
        )}
      </div>

      {visible && groupes.length > 1 && (
        <div className="puces puces--defilement defilement" role="group" aria-label="Type de produit">
          {["", ...groupes].map((choix) => (
            <button key={choix} className="puce" type="button" aria-pressed={groupe === choix} onClick={() => setGroupe(choix)}>
              {choix || "Tous"}
            </button>
          ))}
        </div>
      )}

      <div className="vitrine__produits">
        {!visible && (
          <div className="liste__vide">
            <p>{etat === "En vacances" ? `${nom} est en vacances. Revenez bientôt !` : `${nom} est fermée pour le moment.`}</p>
          </div>
        )}
        {visible && !produits.length && <div className="liste__vide"><p>Les produits arrivent bientôt.</p></div>}
        {visible && produits.length > 0 && (
          <ul className="produits produits--grille">
            {affiches.map((produit) => (
              <li key={produit.id}>
                {apercu ? <CarteApercu produit={produit} boutique={nom} /> : <CarteProduit produit={produit} />}
              </li>
            ))}
          </ul>
        )}
      </div>
      <div className="vitrine__protection"><Encadre lignes={PROTECTION} /></div>
    </div>
  );
}

/** Vitrine publique d'une boutique, telle que la voient les clientes. */
export default function Boutique() {
  const { id } = useParams();
  const { vendeur } = useVendeur();
  const boutique = trouverBoutique(id, vendeur);
  if (!boutique) return <Introuvable texte="Cette boutique n'existe pas ou a fermé." />;

  return (
    <>
      <EnteteRetour titre="Boutique" balise="p" repli={boutique.apercu && vendeur ? "/vendeur/boutique" : "/boutiques"} />
      <Vitrine key={id} boutique={boutique} />
    </>
  );
}
