import { useState } from "react";
import { Link, Navigate, useNavigate } from "react-router";
import { useAchats } from "../AchatsContext.jsx";
import { useCompte } from "../CompteContext.jsx";
import Champ from "../components/Champ.jsx";
import EnteteRetour from "../components/EnteteRetour.jsx";
import Etapes from "../components/Etapes.jsx";
import Icone from "../components/Icone.jsx";
import ListeArticles from "../components/ListeArticles.jsx";
import Montants from "../components/Montants.jsx";
import OptionRadio from "../components/OptionRadio.jsx";
import { ZONES } from "../data/catalogue.js";
import { normaliserTelephone } from "../data/comptes.js";
import { formaterPrix } from "../formaterPrix.js";

const prixCourt = ({ prix, aPartirDe }) =>
  `${aPartirDe ? "dès " : ""}${formaterPrix(prix).replace("FCFA", "F")}`;

/** Étape 1 de la commande : adresse, zone de livraison et vérification des articles. */
export default function Commande() {
  const naviguer = useNavigate();
  const { compte, changerAdresse } = useCompte();
  const { articles, nombreArticles, zone, choisirZone, retirerDuPanier } = useAchats();
  const [edition, setEdition] = useState(!compte.adresse);
  const [erreurTelephone, setErreurTelephone] = useState("");

  if (!articles.length) return <Navigate to="/panier" replace />;

  // Le bouton « Continuer » envoie ce formulaire quand il est ouvert : l'adresse est donc toujours enregistrée.
  const enregistrer = (evenement) => {
    evenement.preventDefault();
    const saisie = Object.fromEntries(new FormData(evenement.currentTarget));
    const telephone = normaliserTelephone(saisie.telephone);
    if (!telephone) return setErreurTelephone("Entrez un numéro à 9 chiffres, par exemple 77 123 45 67.");
    changerAdresse({ lieu: saisie.lieu.trim(), telephone });
    setErreurTelephone("");
    setEdition(false);
    if (evenement.nativeEvent.submitter?.value === "continuer") naviguer("/commande/paiement");
  };

  return (
    <>
      <EnteteRetour titre="Récapitulatif" repli="/panier" panier={false} />
      <Etapes active={1} />
      <div className="commande">
        <div className="commande__choix">
          <section className="bloc">
            <div className="section__titre">
              <h2>Adresse de livraison</h2>
              {!edition && <button type="button" onClick={() => setEdition(true)}>Modifier</button>}
            </div>
            {edition ? (
              <form className="cadre adresse-formulaire" id="adresse" onSubmit={enregistrer}>
                <Champ
                  etiquette="Adresse" name="lieu" autoComplete="street-address" pattern=".*\S.*"
                  placeholder="Quartier, rue ou villa, ville" defaultValue={compte.adresse?.lieu}
                />
                <Champ
                  etiquette="Téléphone pour la livraison" name="telephone" type="tel" autoComplete="tel"
                  defaultValue={compte.adresse?.telephone ?? compte.telephone} erreur={erreurTelephone}
                />
                <div className="adresse-formulaire__actions">
                  <button className="bouton bouton--secondaire" type="submit">Enregistrer</button>
                  {compte.adresse && (
                    <button className="bouton bouton--texte" type="button" onClick={() => setEdition(false)}>Annuler</button>
                  )}
                </div>
              </form>
            ) : (
              <div className="cadre adresse">
                <Icone nom="localisation" />
                <div>
                  <p>{compte.nom} · {compte.adresse.nom}</p>
                  <p>{compte.adresse.lieu}</p>
                  <p className="adresse__telephone">{compte.adresse.telephone}</p>
                  <Link className="adresse__autre" to="/compte/adresses">Choisir une autre adresse</Link>
                </div>
              </div>
            )}
          </section>

          <section className="bloc" role="radiogroup" aria-labelledby="titre-zone">
            <h2 id="titre-zone">Zone de livraison</h2>
            {ZONES.map((z) => (
              <OptionRadio
                key={z.id}
                groupe="zone"
                choisie={z.id === zone.id}
                onChoisir={() => choisirZone(z.id)}
                visuel={<Icone nom="livraison" />}
                titre={z.nom}
                texte={z.texte}
                fin={prixCourt(z)}
              />
            ))}
            <p className="bloc__note">
              Hors Dakar : le prix final (3&nbsp;000&nbsp;F ou plus selon la ville) vous est confirmé par SMS avant l'expédition.
            </p>
          </section>
        </div>

        <div className="commande__resume">
          <section className="bloc">
            <h2>Vos articles ({nombreArticles})</h2>
            <ListeArticles
              articles={articles.map(({ produit, quantite }) => ({ ...produit, quantite }))}
              onRetirer={retirerDuPanier}
            />
          </section>
          <section className="bloc bloc--montants" aria-label="Montants">
            <Montants libelleTotal="Total à payer" />
          </section>
          <div className="barre-fixe">
            <button
              className="bouton bouton--grand"
              type={edition ? "submit" : "button"}
              form={edition ? "adresse" : undefined}
              value="continuer"
              onClick={edition ? undefined : () => naviguer("/commande/paiement")}
            >
              Continuer vers le paiement
            </button>
          </div>
        </div>
      </div>
    </>
  );
}
