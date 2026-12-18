import { startTransition, useEffect, useRef, useState } from "react";
import { Navigate, useNavigate, useParams } from "react-router";
import Champ from "../../components/Champ.jsx";
import ChampFichier from "../../components/ChampFichier.jsx";
import ChoixCouleurs from "../../components/ChoixCouleurs.jsx";
import EnteteRetour from "../../components/EnteteRetour.jsx";
import Icone from "../../components/Icone.jsx";
import Panneau from "../../components/Panneau.jsx";
import { COMMISSION, PHOTOS_MAX } from "../../data/produitsVendeur.js";
import { CATEGORIES } from "../../data/vendeur.js";
import { formaterPrix } from "../../formaterPrix.js";
import { reduireImage } from "../../reduireImage.js";
import { useProduitsVendeur } from "../../useProduitsVendeur.js";
import { useVendeur } from "../../VendeurContext.jsx";

const IMAGES = ["image/jpeg", "image/png", "image/webp"];
const LISTE = "/vendeur/produits";

const garderChiffres = (texte) => texte.replace(/\D/g, "");

function verifier({ photos, nom, prix, quantite }) {
  const erreurs = {};
  if (!photos.length) erreurs.photos = "Ajoutez au moins une photo.";
  if (!nom.trim()) erreurs.nom = "Entrez le nom du produit.";
  if (!Number(prix)) erreurs.prix = "Entrez le prix.";
  if (quantite === "") erreurs.quantite = "Entrez la quantité.";
  return erreurs;
}

/** Ajout d'un produit, ou modification si l'adresse contient un identifiant. */
export default function FormulaireProduit() {
  const { id } = useParams();
  const naviguer = useNavigate();
  const { vendeur } = useVendeur();
  const { produits, enregistrer, supprimer } = useProduitsVendeur();
  const suppression = useRef(null);
  const formulaire = useRef(null);
  const [erreurs, setErreurs] = useState({});

  const existant = produits.find((produit) => produit.id === id);
  const [produit, setProduit] = useState(() => ({
    photos: [],
    nom: "",
    categorie: vendeur.boutique.categories[0],
    description: "",
    couleurs: [],
    ...existant,
    // Gardés en texte pendant la saisie
    prix: String(existant?.prix ?? ""),
    quantite: String(existant?.quantite ?? ""),
  }));

  // Amène au premier champ à corriger
  useEffect(() => {
    formulaire.current?.querySelector("[aria-invalid='true']")?.focus();
  }, [erreurs]);

  if (id && !existant) return <Navigate to={LISTE} replace />;

  const { photos, nom, prix, quantite } = produit;
  const changer = (changements) => {
    setProduit((p) => ({ ...p, ...changements }));
    setErreurs({});
  };
  const commission = Math.round(Number(prix) * COMMISSION);

  const sauver = (publie) => {
    const problemes = verifier(produit);
    if (publie && Object.keys(problemes).length) return setErreurs(problemes);
    if (problemes.nom) return setErreurs({ nom: problemes.nom }); // un brouillon peut être incomplet, mais pas sans nom

    const enregistre = {
      ...produit,
      exemple: false,
      id: id ?? Date.now().toString(36),
      nom: nom.trim(),
      description: produit.description.trim(),
      prix: prix === "" ? null : Number(prix),
      quantite: quantite === "" ? null : Number(quantite),
      publie,
    };
    try {
      enregistrer(enregistre);
    } catch (probleme) {
      return setErreurs({ general: probleme.message });
    }

    const vientDeSortir = publie && !existant?.publie && enregistre.quantite > 0;
    if (vientDeSortir) return naviguer(`${LISTE}/${enregistre.id}/publie`, { replace: true });
    const message = publie ? `${enregistre.nom} est à jour.` : `${enregistre.nom} est enregistré en brouillon.`;
    naviguer(LISTE, { replace: true, state: { message } });
  };

  return (
    <div className="produit-vendeur">
      <EnteteRetour titre={id ? "Modifier le produit" : "Ajouter un produit"} repli={LISTE} panier={false} />
      <form
        className="produit-vendeur__formulaire"
        ref={formulaire}
        noValidate
        onSubmit={(evenement) => {
          evenement.preventDefault();
          sauver(true);
        }}
      >
        <div className="produit-vendeur__saisie">
          <section>
            <h2>Photos ({photos.length}/{PHOTOS_MAX})</h2>
            <ul className="vignettes">
              {photos.map((photo, index) => (
                <li key={`${index}-${photo.slice(-24)}`}>
                  <img src={photo} alt={`Photo ${index + 1}`} />
                  <button
                    type="button" aria-label={`Retirer la photo ${index + 1}`}
                    onClick={() => changer({ photos: photos.filter((_, autre) => autre !== index) })}
                  >
                    <Icone nom="fermer-14" />
                  </button>
                </li>
              ))}
              {photos.length < PHOTOS_MAX && (
                <li className="vignettes__ajout">
                  <ChampFichier
                    className="depot depot--vignette" types={IMAGES} multiple erreur={erreurs.photos}
                    onFichier={async (fichier) => {
                      const photo = await reduireImage(fichier, 480, 480);
                      setErreurs({});
                      setProduit((p) => ({ ...p, photos: [...p.photos, photo].slice(0, PHOTOS_MAX) }));
                    }}
                  >
                    <Icone nom="photo" />Ajouter<span className="masque"> des photos</span>
                  </ChampFichier>
                </li>
              )}
            </ul>
            <p className="produit-vendeur__conseil">Fond clair, bonne lumière : la première photo sert de couverture.</p>
          </section>

          <section>
            <h2>Informations</h2>
            <Champ
              etiquette="Nom du produit" name="nom" placeholder="Ex. Voile en soie" maxLength="60"
              value={nom} onChange={(e) => changer({ nom: e.target.value })} erreur={erreurs.nom}
            />
            <Champ
              etiquette="Catégorie" name="categorie" options={CATEGORIES}
              value={produit.categorie} onChange={(e) => changer({ categorie: e.target.value })}
            />
            <Champ
              etiquette="Description" name="description" placeholder="Décrivez en quelques mots" required={false}
              maxLength="300" value={produit.description} onChange={(e) => changer({ description: e.target.value })}
            />
          </section>

          <section>
            <h2>Prix et stock</h2>
            <div className="produit-vendeur__paire">
              <Champ
                etiquette="Prix (FCFA)" name="prix" placeholder="Ex. 5 000" inputMode="numeric" autoComplete="off"
                value={prix} onChange={(e) => changer({ prix: garderChiffres(e.target.value).slice(0, 8) })}
                erreur={erreurs.prix}
              />
              <Champ
                etiquette="Quantité" name="quantite" placeholder="Ex. 10" inputMode="numeric" autoComplete="off"
                value={quantite} onChange={(e) => changer({ quantite: garderChiffres(e.target.value).slice(0, 5) })}
                erreur={erreurs.quantite}
              />
            </div>
            <ChoixCouleurs choisies={produit.couleurs} onChange={(couleurs) => changer({ couleurs })} />
          </section>
        </div>

        <div className="produit-vendeur__resume">
          <dl className="gain">
            <div><dt>Prix de vente</dt><dd>{formaterPrix(Number(prix))}</dd></div>
            <div><dt>Commission Sunu Luuma (10&nbsp;%)</dt><dd>−&nbsp;{formaterPrix(commission)}</dd></div>
            <div className="gain__net"><dt>Vous recevez</dt><dd>{formaterPrix(Number(prix) - commission)}</dd></div>
          </dl>
          {erreurs.general && <p className="erreur" role="alert">{erreurs.general}</p>}
          <div className="barre-fixe barre-fixe--duo">
            <button className="bouton bouton--secondaire bouton--grand" type="button" onClick={() => sauver(false)}>
              Brouillon
            </button>
            <button className="bouton bouton--grand" type="submit">
              {existant?.publie ? "Enregistrer" : "Publier le produit"}
            </button>
          </div>
          {existant && (
            <button className="produit-vendeur__supprimer" type="button" onClick={() => suppression.current.showModal()}>
              <Icone nom="poubelle" />Supprimer ce produit
            </button>
          )}
        </div>
      </form>

      {existant && (
        <Panneau ref={suppression} titre="Supprimer ce produit ?">
          <p>{existant.nom} sera retiré de votre boutique. Cette action est définitive.</p>
          <div className="pile">
            <button
              className="bouton bouton--grand" type="button"
              // Les deux ensemble : sinon la page, sans produit, reviendrait à la liste sans le message.
              onClick={() => startTransition(() => {
                supprimer(id);
                naviguer(LISTE, { replace: true, state: { message: `${existant.nom} a été supprimé.` } });
              })}
            >
              Supprimer
            </button>
            <button className="bouton bouton--texte bouton--grand" type="button" onClick={() => suppression.current.close()}>
              Annuler
            </button>
          </div>
        </Panneau>
      )}
    </div>
  );
}
