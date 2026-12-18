import { useRef, useState } from "react";
import { Navigate, useNavigate } from "react-router";
import ApercuBoutique from "../../components/ApercuBoutique.jsx";
import Champ from "../../components/Champ.jsx";
import ChampFichier from "../../components/ChampFichier.jsx";
import EnteteRetour from "../../components/EnteteRetour.jsx";
import Icone from "../../components/Icone.jsx";
import Panneau from "../../components/Panneau.jsx";
import Progression from "../../components/Progression.jsx";
import { adresseLibre, CATEGORIES, CATEGORIES_PAR_ACTIVITE, creerAdresse } from "../../data/vendeur.js";
import { reduireImage } from "../../reduireImage.js";
import { useVendeur } from "../../VendeurContext.jsx";

const IMAGES = ["image/jpeg", "image/png", "image/webp"];
const DESCRIPTION_MAX = 200;

/** Étape 2 sur 2 : création de la vitrine, avec aperçu en direct. */
export default function CreationBoutique() {
  const naviguer = useNavigate();
  const { vendeur, modifier } = useVendeur();
  const apercu = useRef(null);
  const [erreurs, setErreurs] = useState({});
  const [boutique, setBoutique] = useState({
    nom: "",
    logo: null,
    banniere: null,
    description: "",
    categories: CATEGORIES_PAR_ACTIVITE[vendeur.activite] ?? [],
  });

  if (vendeur.boutique) return <Navigate to="/vendeur" replace />;

  const changer = (changements) => {
    setBoutique((b) => ({ ...b, ...changements }));
    setErreurs({});
  };
  const adresse = creerAdresse(boutique.nom);
  const libre = adresse && adresseLibre(adresse);
  const erreurNom = adresse && !libre
    ? `sunuluuma.sn/${adresse} est déjà pris. Essayez un autre nom.`
    : erreurs.nom;

  const envoyer = (evenement) => {
    evenement.preventDefault();
    if (!adresse) return setErreurs({ nom: "Entrez le nom de votre boutique." });
    if (!libre) return; // déjà signalé sous le champ
    if (!boutique.categories.length) return setErreurs({ categories: "Choisissez au moins une catégorie." });
    modifier({
      boutique: { ...boutique, nom: boutique.nom.trim(), description: boutique.description.trim(), adresse },
    });
    naviguer("/vendeur", { replace: true });
  };

  return (
    <>
      <EnteteRetour titre="Ma boutique" balise="p" repli="/vendeur/creation/profil" panier={false} />
      <div className="assistant">
        <form className="assistant__formulaire" onSubmit={envoyer}>
          <Progression nom="Création de la boutique" etape={2} />
          <h1>Créez votre vitrine</h1>

          <ChampFichier
            className="photo-ronde photo-ronde--logo"
            types={IMAGES}
            onFichier={async (fichier) => changer({ logo: await reduireImage(fichier, 192, 192) })}
          >
            <span className="photo-ronde__image">
              {boutique.logo ? <img src={boutique.logo} alt="" /> : <Icone nom="photo" />}
            </span>
            <span>
              <span className="photo-ronde__titre">Logo de la boutique</span>
              <strong>{boutique.logo ? "Changer le logo" : "Ajouter un logo"}</strong>
            </span>
          </ChampFichier>

          <Champ
            etiquette="Nom de la boutique" name="nom" placeholder="Ex. Ma boutique" maxLength="40"
            value={boutique.nom} onChange={(e) => changer({ nom: e.target.value })}
            aide={libre ? `sunuluuma.sn/${adresse} est disponible` : undefined} erreur={erreurNom}
          />

          <fieldset className="champ">
            <legend className="champ__etiquette">Catégories principales</legend>
            <div className="puces">
              {CATEGORIES.map((nom) => {
                const choisie = boutique.categories.includes(nom);
                return (
                  <button
                    key={nom} className="puce" type="button" aria-pressed={choisie}
                    onClick={() => changer({
                      categories: CATEGORIES.filter((c) => (c === nom ? !choisie : boutique.categories.includes(c))),
                    })}
                  >
                    {nom}
                  </button>
                );
              })}
            </div>
            {erreurs.categories && <p className="erreur" role="alert">{erreurs.categories}</p>}
          </fieldset>

          <Champ
            etiquette="Description" name="description" placeholder="Décrivez en quelques mots" required={false}
            maxLength={DESCRIPTION_MAX} value={boutique.description}
            onChange={(e) => changer({ description: e.target.value })}
            aide={`${boutique.description.length} / ${DESCRIPTION_MAX} caractères`}
          />

          <ChampFichier
            titre="Ajouter une bannière"
            texte="Format paysage conseillé · 1200 × 400 px"
            types={IMAGES}
            choisi={boutique.banniere ? "Bannière ajoutée" : ""}
            onFichier={async (fichier) => changer({ banniere: await reduireImage(fichier, 1200, 400) })}
          />

          <div className="barre-fixe barre-fixe--duo">
            <button
              className="bouton bouton--secondaire bouton--grand assistant__apercevoir"
              type="button"
              onClick={() => apercu.current.showModal()}
            >
              Aperçu
            </button>
            <button className="bouton bouton--grand" type="submit">Créer ma boutique</button>
          </div>
        </form>
        <aside className="assistant__aide assistant__aide--apercu">
          <h2>Aperçu en direct</h2>
          <ApercuBoutique boutique={boutique} />
        </aside>
      </div>
      <Panneau ref={apercu} titre="Aperçu de la vitrine"><ApercuBoutique boutique={boutique} /></Panneau>
    </>
  );
}
