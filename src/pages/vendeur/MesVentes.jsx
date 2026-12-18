import { useRef, useState } from "react";
import { Link } from "react-router";
import { useActivite } from "../../ActiviteContext.jsx";
import Champ from "../../components/Champ.jsx";
import Icone from "../../components/Icone.jsx";
import NoteExemple from "../../components/NoteExemple.jsx";
import Panneau from "../../components/Panneau.jsx";
import { calculerGain, creerPeriodes } from "../../data/commandesVendeur.js";
import { COMMISSION } from "../../data/produitsVendeur.js";
import { moyenDeVersement } from "../../data/vendeur.js";
import { jourMois } from "../../dates.js";
import { formaterPrix, formaterPrixCourt } from "../../formaterPrix.js";
import { useVendeur } from "../../VendeurContext.jsx";

const OPERATIONS_VISIBLES = 4;
const RETRAIT_MIN = 500;

/** Popup de retrait : tout le solde est proposé, le vendeur peut en demander moins. */
function Retrait({ ref, solde, moyen, numero, onRetirer }) {
  const [saisie, setSaisie] = useState(null); // null : tout le solde
  const [erreur, setErreur] = useState("");
  const montant = Number(saisie ?? solde);

  return (
    <Panneau ref={ref} titre={`Retirer vers ${moyen}`} className="panneau--texte">
      <form
        className="pile" noValidate
        onSubmit={(evenement) => {
          evenement.preventDefault();
          if (montant > solde) return setErreur(`Votre solde est de ${formaterPrix(solde)}.`);
          if (montant < RETRAIT_MIN) return setErreur(`Le montant minimum est de ${formaterPrix(RETRAIT_MIN)}.`);
          onRetirer(montant);
          setSaisie(null);
          ref.current.close();
        }}
      >
        <p>Solde disponible : {formaterPrix(solde)}. L'argent part vers {moyen}&nbsp;·&nbsp;{numero}.</p>
        <Champ
          etiquette="Montant (FCFA)" name="montant" inputMode="numeric" autoComplete="off"
          value={saisie ?? String(solde)} erreur={erreur}
          onChange={(e) => {
            setSaisie(e.target.value.replace(/\D/g, "").slice(0, 8));
            setErreur("");
          }}
        />
        <button className="bouton bouton--grand" type="submit">Retirer {formaterPrix(montant)}</button>
      </form>
    </Panneau>
  );
}

export default function MesVentes() {
  const { vendeur } = useVendeur();
  const { commandes, solde, versements, enAttente, retirer } = useActivite();
  const retrait = useRef(null);
  const [idPeriode, setIdPeriode] = useState("mois");
  const [toutVoir, setToutVoir] = useState(false);
  const [message, setMessage] = useState("");

  const { moyen, numero } = moyenDeVersement(vendeur);
  const periodes = creerPeriodes();
  const { titre, commandes: nombre, brut, retours } = periodes.find(({ id }) => id === idPeriode);
  const commission = Math.round(brut * COMMISSION);

  const operations = [
    ...commandes.filter(({ etat }) => etat === "livree").map(({ numero: reference, livreeLe, articles }) => ({
      id: reference,
      nom: `Vente · ${reference}`,
      lien: `/vendeur/commandes/${reference}`,
      date: livreeLe,
      detail: articles.map(({ nom, quantite }) => (quantite > 1 ? `${nom} ×\u00a0${quantite}` : nom)).join(", "),
      montant: calculerGain(articles).net,
    })),
    ...versements.map(({ id, date, montant }) => ({
      id, date, nom: `Versement ${moyen}`, detail: `vers ${numero}`, montant: -montant,
    })),
  ].sort((a, b) => b.date - a.date);

  return (
    <div className="ventes">
      <h1 className="masque">Mes ventes</h1>

      <section className="ventes__solde" aria-label="Solde">
        <p className="ventes__etiquette">Solde disponible</p>
        <p className="ventes__montant">{formaterPrix(solde)}</p>
        <p className="ventes__attente">{formaterPrix(enAttente)} en attente de livraison</p>
        <button
          className="bouton bouton--grand" type="button" disabled={solde < RETRAIT_MIN}
          onClick={() => retrait.current.showModal()}
        >
          Retirer vers {moyen}
        </button>
        {message && <p className="ventes__message" role="status">{message}</p>}
      </section>

      <section className="ventes__recap">
        <div className="puces puces--defilement defilement" role="group" aria-label="Période">
          {periodes.map(({ id, nom }) => (
            <button key={id} className="puce" type="button" aria-pressed={id === idPeriode} onClick={() => setIdPeriode(id)}>
              {nom}
            </button>
          ))}
        </div>
        <h2>Récapitulatif {titre}</h2>
        <dl className="montants">
          <div><dt>Ventes brutes ({nombre} commandes)</dt><dd>{formaterPrix(brut)}</dd></div>
          <div><dt>Commissions Sunu Luuma</dt><dd>−&nbsp;{formaterPrix(commission)}</dd></div>
          <div><dt>Retours remboursés</dt><dd>−&nbsp;{formaterPrix(retours)}</dd></div>
          <div className="montants__total montants__net">
            <dt>Revenus nets</dt><dd>{formaterPrix(brut - commission - retours)}</dd>
          </div>
        </dl>
      </section>

      <section className="ventes__historique">
        <div className="section__titre">
          <h2>Historique</h2>
          {operations.length > OPERATIONS_VISIBLES && (
            <button type="button" aria-expanded={toutVoir} onClick={() => setToutVoir(!toutVoir)}>
              {toutVoir ? "Voir moins" : "Tout voir"}
            </button>
          )}
        </div>
        <ul className="cadre operations">
          {operations.slice(0, toutVoir ? undefined : OPERATIONS_VISIBLES).map(({ id, nom, lien, date, detail, montant }) => (
            <li key={id} className={montant > 0 ? "operation--vente" : ""}>
              <span className="operation__picto"><Icone nom={montant > 0 ? "colis-18" : "portefeuille-18"} /></span>
              <div>
                <p>{lien ? <Link to={lien}>{nom}</Link> : nom}</p>
                <p>{jourMois(date)} · {detail}</p>
              </div>
              <p className="operation__montant">{montant > 0 ? "+" : "−"}&nbsp;{formaterPrixCourt(Math.abs(montant))}</p>
            </li>
          ))}
        </ul>
        <NoteExemple>Chiffres d'exemple, en attendant vos premières ventes.</NoteExemple>
      </section>

      <Retrait
        ref={retrait} solde={solde} moyen={moyen} numero={numero}
        onRetirer={(montant) => {
          retirer(montant);
          setMessage(`Retrait de ${formaterPrix(montant)} enregistré. Démonstration : aucun argent n'est envoyé.`);
        }}
      />
    </div>
  );
}
