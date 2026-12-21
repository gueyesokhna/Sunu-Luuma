import { useAdmin } from "../../AdminContext.jsx";
import {
  InformationAdmin, KpiAdmin, TableauAdmin, telechargerCsv, TitreAdmin, ToastAdmin, useToast,
} from "../../components/OutilsAdmin.jsx";
import { MOYENS_PAIEMENT, STATISTIQUES_PAIEMENTS, VERSEMENTS } from "../../data/admin.js";
import { formaterPrixCourt } from "../../formaterPrix.js";

const COLONNES = [
  { id: "boutique", libelle: "Boutique", principal: true },
  { id: "ventes", libelle: "Ventes", largeur: 100, droite: true },
  { id: "commission", libelle: "Commission", largeur: 96, droite: true },
  { id: "versement", libelle: "Versement", largeur: 108, droite: true },
  { id: "statut", libelle: "Statut", largeur: 96 },
];

export default function PaiementsAdmin() {
  const { moderation, decider } = useAdmin();
  const [toast, afficherToast, fermerToast] = useToast();
  const lance = Boolean(moderation.versements.lance);

  const lignes = VERSEMENTS.map((ligne) => ({ ...ligne, statut: lance ? "verse" : ligne.statut }));
  const aVerser = lignes.filter(({ statut }) => statut === "programme");
  // Chiffres de la maquette : le montant à verser n'est pas la somme des deux lignes programmées.
  const montantAVerser = lance ? 0 : STATISTIQUES_PAIEMENTS.aVerser;
  const verse = STATISTIQUES_PAIEMENTS.verse + (lance ? STATISTIQUES_PAIEMENTS.aVerser : 0);

  const lancer = () => {
    decider("versements", { lance: true });
    afficherToast({
      titre: "Versements envoyés",
      texte: `${aVerser.map(({ boutique, versement }) => `${boutique} : ${formaterPrixCourt(versement)}`).join(" · ")}, par Wave.`,
    });
  };

  const exporter = () => {
    telechargerCsv(
      "paiements-decembre-2026.csv",
      ["Boutique", "Ventes (F)", "Commission (F)", "Versement (F)", "Statut"],
      lignes.map((ligne) => [ligne.boutique, ligne.ventes, ligne.commission, ligne.versement, ligne.statut === "verse" ? "Versé" : "Programmé"]),
    );
    afficherToast({ titre: "Relevé exporté", texte: "Le relevé des paiements de décembre (.csv) est téléchargé." });
  };

  return (
    <div className="page-admin">
      <TitreAdmin titre="Paiements et versements" texte="Encaissements, commission de 10 % et versements aux vendeuses · décembre 2026">
        <button className="bouton bouton--secondaire bouton--admin" type="button" onClick={exporter}>Exporter</button>
        <button className="bouton bouton--admin" type="button" disabled={!aVerser.length} onClick={lancer}>Lancer les versements</button>
      </TitreAdmin>

      <div className="indicateurs-admin">
        <KpiAdmin icone="kpi-portefeuille" badge={STATISTIQUES_PAIEMENTS.evolution} classeBadge="badge--livree" valeur={formaterPrixCourt(STATISTIQUES_PAIEMENTS.encaisse)} libelle="Encaissé ce mois" />
        <KpiAdmin icone="kpi-statistiques" badge="10 %" classeBadge="badge--nouvelle" valeur={formaterPrixCourt(STATISTIQUES_PAIEMENTS.commission)} libelle="Commission Sunu Luuma" />
        <KpiAdmin icone="kpi-succes" valeur={formaterPrixCourt(verse)} libelle="Versé aux vendeuses" />
        <KpiAdmin
          icone="kpi-horloge"
          badge={aVerser.length ? `${aVerser.length} boutiques` : undefined}
          valeur={formaterPrixCourt(montantAVerser)}
          libelle="À verser"
        />
      </div>

      <div className="colonnes-admin colonnes-admin--moyens">
        <TableauAdmin
          titre="Versements aux vendeuses"
          sousTitre="Versement = ventes − 10 %"
          colonnes={COLONNES}
          compact
          lignes={lignes}
          cle="id"
          cellules={(ligne) => ({
            boutique: <span className="donnees-admin__normal">{ligne.boutique}</span>,
            ventes: formaterPrixCourt(ligne.ventes),
            commission: formaterPrixCourt(ligne.commission),
            versement: <strong className="donnees-admin__fort">{formaterPrixCourt(ligne.versement)}</strong>,
            statut: ligne.statut === "verse"
              ? <span className="badge badge--livree">Versé</span>
              : <span className="badge">Programmé</span>,
          })}
        />
        <section className="carte-admin carte-admin--infos moyens-admin" aria-labelledby="moyens-paiement">
          <div className="carte-admin__entete"><h2 id="moyens-paiement">Moyens de paiement</h2></div>
          {MOYENS_PAIEMENT.map(({ libelle, part }) => (
            <div className="jauge-admin" key={libelle}>
              <p><span>{libelle}</span><strong>{part} %</strong></p>
              <div className="jauge-admin__fond" role="img" aria-label={`${libelle} : ${part} % des paiements`}>
                <span style={{ width: `${part}%` }} />
              </div>
            </div>
          ))}
          <InformationAdmin icone="cadenas-18" taille={18}>Paiement en ligne uniquement : pas de paiement à la livraison.</InformationAdmin>
        </section>
      </div>

      <ToastAdmin toast={toast} onFermer={fermerToast} />
    </div>
  );
}
