import { useState } from "react";
import { Link } from "react-router";
import ApercuBoutique from "../../components/ApercuBoutique.jsx";
import Champ from "../../components/Champ.jsx";
import ChampFichier from "../../components/ChampFichier.jsx";
import ChoixCategories from "../../components/ChoixCategories.jsx";
import ChoixPhoto, { IMAGES } from "../../components/ChoixPhoto.jsx";
import FenetreFormulaire from "../../components/FenetreFormulaire.jsx";
import LogoBoutique from "../../components/LogoBoutique.jsx";
import { Interrupteur, LigneReglage } from "../../components/Reglages.jsx";
import { AVIS } from "../../data/tableauDeBord.js";
import { adresseLibre, creerAdresse, DESCRIPTION_MAX, etatBoutique, lieuDeRamassage, VILLES } from "../../data/vendeur.js";
import { reduireImage } from "../../reduireImage.js";
import { useProduitsVendeur } from "../../useProduitsVendeur.js";
import { useVendeur } from "../../VendeurContext.jsx";

/* Chaque fenêtre reçoit la boutique, `enregistrer(changements)` et `onFermer`. */

function Informations({ boutique, enregistrer, onFermer }) {
  const [categories, setCategories] = useState(boutique.categories);
  const [description, setDescription] = useState(boutique.description ?? "");

  const valider = ({ nom: saisie }) => {
    const nom = saisie.trim();
    const adresse = creerAdresse(nom);
    if (!adresse) throw new Error("Entrez le nom de votre boutique.");
    if (adresse !== creerAdresse(boutique.nom) && adresse !== boutique.adresse && !adresseLibre(adresse)) {
      throw new Error("Une autre boutique porte déjà ce nom.");
    }
    if (!categories.length) throw new Error("Choisissez au moins une catégorie.");
    enregistrer({ nom, categories, description: description.trim() });
  };

  return (
    <FenetreFormulaire titre="Informations de la boutique" onEnregistrer={valider} onFermer={onFermer}>
      <Champ
        etiquette="Nom de la boutique" name="nom" maxLength="40" defaultValue={boutique.nom}
        aide={`L'adresse de votre vitrine ne change pas : sunuluuma.sn/${boutique.adresse}`}
      />
      <ChoixCategories categories={categories} onChange={setCategories} />
      <Champ
        etiquette="Description" name="description" placeholder="Décrivez en quelques mots" required={false}
        maxLength={DESCRIPTION_MAX} value={description} onChange={(e) => setDescription(e.target.value)}
        aide={`${description.length} / ${DESCRIPTION_MAX} caractères`}
      />
    </FenetreFormulaire>
  );
}

function Logo({ boutique, enregistrer, onFermer }) {
  const [logo, setLogo] = useState(boutique.logo);

  return (
    <FenetreFormulaire titre="Logo et identité" onEnregistrer={() => enregistrer({ logo })} onFermer={onFermer}>
      <ChoixPhoto logo photo={logo} onPhoto={setLogo} />
      <p className="fenetre-formulaire__note">
        Choisissez une image carrée et lisible en petit. Sans logo, les initiales de votre boutique sont affichées.
      </p>
      {logo && <button className="fenetre-formulaire__retirer" type="button" onClick={() => setLogo(null)}>Retirer le logo</button>}
    </FenetreFormulaire>
  );
}

function Personnalisation({ boutique, enregistrer, onFermer }) {
  const [banniere, setBanniere] = useState(boutique.banniere);

  return (
    <FenetreFormulaire titre="Personnalisation de la vitrine" onEnregistrer={() => enregistrer({ banniere })} onFermer={onFermer}>
      <ApercuBoutique boutique={{ ...boutique, banniere }} />
      <ChampFichier
        titre="Ajouter une bannière"
        texte="Format paysage conseillé · 1200 × 400 px"
        types={IMAGES}
        choisi={banniere ? "Changer la bannière" : ""}
        onFichier={async (fichier) => setBanniere(await reduireImage(fichier, 1200, 400))}
      />
      {banniere && <button className="fenetre-formulaire__retirer" type="button" onClick={() => setBanniere(null)}>Retirer la bannière</button>}
    </FenetreFormulaire>
  );
}

function Ramassage({ lieu, enregistrer, onFermer }) {
  const valider = ({ ville, quartier, repere }) =>
    enregistrer({ ramassage: { ville, quartier: quartier.trim(), repere: repere.trim() } });

  return (
    <FenetreFormulaire titre="Adresse de ramassage" onEnregistrer={valider} onFermer={onFermer}>
      <p className="fenetre-formulaire__note">
        Le livreur y récupère vos colis. Vos clientes ne voient que la ville.
      </p>
      <Champ etiquette="Ville" name="ville" options={VILLES} defaultValue={lieu.ville} />
      <Champ etiquette="Quartier" name="quartier" placeholder="Ex. Sacré-Cœur" pattern=".*\S.*" defaultValue={lieu.quartier} />
      <Champ
        etiquette="Rue ou point de repère" name="repere" placeholder="Ex. En face de la pharmacie" required={false}
        maxLength="120" defaultValue={lieu.repere}
      />
    </FenetreFormulaire>
  );
}

const REGLAGES = [
  { nom: "Informations de la boutique", icone: "reglage-boutique", Fenetre: Informations },
  { nom: "Logo et identité", icone: "reglage-image", Fenetre: Logo },
  { nom: "Personnalisation de la vitrine", icone: "reglage-modifier", Fenetre: Personnalisation },
  { nom: "Adresse de ramassage", icone: "reglage-localisation", Fenetre: Ramassage },
];

export default function MaBoutique() {
  const { vendeur, modifier } = useVendeur();
  const { produits } = useProduitsVendeur();
  const [ouvert, setOuvert] = useState(null); // réglage affiché dans une fenêtre
  const [message, setMessage] = useState("");
  const { boutique } = vendeur;
  const { nom, banniere, ouverte = true, vacances = false } = boutique;
  const etat = etatBoutique(boutique);
  const nombre = produits.filter(({ publie }) => publie).length;

  const changer = (changements) => modifier({ boutique: { ...boutique, ...changements } });

  return (
    <div className="reglages ma-boutique">
      <h1 className="masque">Ma boutique</h1>
      <p className={message ? "message" : "masque"} role="status">{message}</p>

      <section className="ma-boutique__vitrine">
        <div className="cadre apercu-vitrine">
          {banniere ? <img className="apercu-vitrine__banniere" src={banniere} alt="" /> : <div className="apercu-vitrine__banniere" />}
          <LogoBoutique boutique={boutique} />
          <div className="apercu-vitrine__texte">
            <p className="apercu-vitrine__nom">{nom}</p>
            <p>{nombre} produit{nombre > 1 ? "s" : ""} · {AVIS.moyenne} ★</p>
          </div>
          <span className={`badge ${etat.visible ? "badge--en-ligne" : ""}`}>{etat.nom}</span>
        </div>
        <Link className="bouton bouton--secondaire bouton--grand" to={`/boutiques/${boutique.adresse}`}>Voir l'aperçu public</Link>
        <p className="note-exemple">La note est un exemple, en attendant vos premiers avis.</p>
      </section>

      <div className="reglages__colonne">
        <section>
          <h2>Gérer ma boutique</h2>
          <ul className="cadre reglages__liste">
            {REGLAGES.map((reglage) => (
              <LigneReglage
                key={reglage.nom} icone={reglage.icone} nom={reglage.nom}
                onClick={() => {
                  setMessage("");
                  setOuvert(reglage);
                }}
              />
            ))}
          </ul>
        </section>

        <section>
          <h2>Disponibilité</h2>
          <ul className="cadre reglages__liste">
            <Interrupteur
              nom="Boutique ouverte"
              texte={etat.visible ? "Vos produits sont visibles et achetables" : "Vos produits sont masqués"}
              actif={ouverte}
              onChange={(valeur) => changer({ ouverte: valeur })}
            />
            <Interrupteur
              nom="Mode vacances" texte="Masque la boutique et met les commandes en pause"
              actif={vacances} onChange={(valeur) => changer({ vacances: valeur })}
            />
          </ul>
        </section>
      </div>

      {ouvert && (
        <ouvert.Fenetre
          boutique={boutique}
          lieu={lieuDeRamassage(vendeur)}
          enregistrer={(changements) => {
            changer(changements);
            setMessage("Votre boutique est à jour.");
          }}
          onFermer={() => setOuvert(null)}
        />
      )}
    </div>
  );
}
