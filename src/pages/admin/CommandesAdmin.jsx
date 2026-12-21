import { useState } from "react";
import { useAdmin } from "../../AdminContext.jsx";
import Icone from "../../components/Icone.jsx";
import {
  BarreOutilsAdmin, contient, passeFiltres, TableauAdmin, telechargerCsv, TitreAdmin, ToastAdmin, useToast,
} from "../../components/OutilsAdmin.jsx";
import { AUJOURDHUI_DEMO, COMMANDES, FILTRES_COMMANDES, STATUTS_COMMANDE, TOTAUX_COMMANDES } from "../../data/admin.js";
import { formaterNombre, formaterPrixCourt } from "../../formaterPrix.js";

const PAR_PAGE = 8;

const ONGLETS = [
  { id: "toutes", titre: "Toutes" },
  { id: "nouvelle", titre: "Nouvelles" },
  { id: "en-cours", titre: "En cours" },
  { id: "livree", titre: "Livrées" },
  { id: "annulee", titre: "Annulées" },
];

const DUREES = { "Aujourd'hui": 1, "7 jours": 7, "30 jours": 30 };

const lireFiltre = (groupe, commande, choix) => (groupe === "periode"
  ? AUJOURDHUI_DEMO - commande.jour < DUREES[choix]
  : commande.paiement === choix);

const COLONNES = [
  { id: "numero", libelle: "N°", largeur: 78, principal: true },
  { id: "date", libelle: "Date", largeur: 56, masqueMobile: true },
  { id: "cliente", libelle: "Cliente" },
  { id: "boutique", libelle: "Boutique" },
  { id: "articles", libelle: "Art.", largeur: 33, masqueMobile: true },
  { id: "total", libelle: "Total", largeur: 75, droite: true },
  { id: "paiement", libelle: "Paiement", largeur: 106, masqueMobile: true },
  { id: "zone", libelle: "Zone", largeur: 90, masqueMobile: true },
  { id: "statut", libelle: "Statut", largeur: 86 },
  { id: "voir", libelle: "", largeur: 22, action: true, masqueMobile: true },
];

export default function CommandesAdmin() {
  const [onglet, setOnglet] = useState("toutes");
  const [recherche, setRecherche] = useState("");
  const [filtres, setFiltres] = useState({});
  const [page, setPage] = useState(0);
  const [toast, afficherToast, fermerToast] = useToast();
  const { moderation } = useAdmin();

  // Statuts changés depuis le détail d'une commande (remise au livreur, annulation).
  const liste = COMMANDES.map((commande) => ({ ...commande, statut: moderation.commandes[commande.numero] ?? commande.statut }));
  const totaux = { ...TOTAUX_COMMANDES };
  COMMANDES.forEach(({ numero, statut }) => {
    const nouveau = moderation.commandes[numero];
    if (nouveau && nouveau !== statut) { totaux[statut] -= 1; totaux[nouveau] += 1; }
  });

  const affine = Boolean(recherche.trim()) || Object.values(filtres).some((choix) => choix?.length);
  const commandes = liste.filter((commande) => (onglet === "toutes" || commande.statut === onglet)
    && contient([commande.numero, commande.cliente, commande.boutique], recherche)
    && passeFiltres(filtres, commande, lireFiltre));

  // Les totaux de la plateforme s'affichent tant que la liste n'est pas affinée.
  const total = affine ? commandes.length : totaux[onglet];
  const pagine = onglet === "toutes" && !affine;
  const pages = Math.max(1, Math.ceil(commandes.length / PAR_PAGE));
  const pageCourante = Math.min(page, pages - 1);
  const visibles = pagine ? commandes.slice(pageCourante * PAR_PAGE, (pageCourante + 1) * PAR_PAGE) : commandes;
  const libelleTotal = `${formaterNombre(total)} commande${total > 1 ? "s" : ""}`;
  const titre = onglet === "toutes" ? libelleTotal : `${ONGLETS.find(({ id }) => id === onglet).titre} · ${libelleTotal}`;

  const changer = (action) => (valeur) => { action(valeur); setPage(0); };

  const exporter = () => {
    telechargerCsv(`sunu-luuma-commandes-${onglet}.csv`,
      ["N°", "Date", "Cliente", "Boutique", "Articles", "Total (FCFA)", "Paiement", "Zone", "Statut"],
      commandes.map((c) => [c.numero, `${c.jour} déc.`, c.cliente, c.boutique, c.articles, c.total, c.paiement, c.zone, STATUTS_COMMANDE[c.statut].libelle]));
    afficherToast({ titre: "Commandes exportées", texte: "Le fichier des commandes (.csv) est téléchargé." });
  };

  return (
    <div className="page-admin">
      <TitreAdmin titre="Commandes" texte="Suivez toutes les commandes passées sur Sunu Luuma.">
        <button className="bouton bouton--secondaire bouton--admin" type="button" onClick={exporter}>Exporter</button>
      </TitreAdmin>

      <BarreOutilsAdmin
        libelleOnglets="Statut des commandes"
        onglets={ONGLETS.map(({ id, titre: nom }) => ({ id, libelle: `${nom} (${totaux[id]})` }))}
        actif={onglet}
        onOnglet={changer(setOnglet)}
        recherche={recherche}
        onRecherche={changer(setRecherche)}
        placeholder="N° de commande ou cliente"
        rechercheEtroite
        groupes={FILTRES_COMMANDES}
        filtres={filtres}
        onFiltres={(choix) => {
          changer(setFiltres)(choix);
          afficherToast({ titre: "Filtres appliqués", texte: "La liste est mise à jour selon vos critères." });
        }}
      />

      <TableauAdmin
        titre={titre}
        sousTitre="Triées par date"
        colonnes={COLONNES}
        lignes={visibles}
        cle="numero"
        vide={recherche.trim() ? `Aucune commande ne correspond à « ${recherche.trim()} ».` : "Aucune commande ne correspond à ces filtres."}
        lien={(commande) => ({ to: `/admin/commandes/${commande.numero}`, libelle: `Voir la commande ${commande.numero} de ${commande.cliente}` })}
        cellules={(commande) => ({
          numero: commande.numero,
          date: `${commande.jour} déc.`,
          cliente: commande.cliente,
          boutique: commande.boutique,
          articles: commande.articles,
          total: formaterPrixCourt(commande.total),
          paiement: commande.paiement,
          zone: commande.zone,
          statut: <span className={`badge ${STATUTS_COMMANDE[commande.statut].classe}`}>{STATUTS_COMMANDE[commande.statut].libelle}</span>,
          voir: <Icone nom="admin/voir-20" width="20" height="20" />,
        })}
      >
        {pagine && (
          <nav className="pagination-admin" aria-label="Pages de commandes">
            <p aria-live="polite">
              Affichage de {pageCourante * PAR_PAGE + 1} à {pageCourante * PAR_PAGE + visibles.length} sur {formaterNombre(total)}
            </p>
            <div>
              <button className="bouton bouton--secondaire bouton--admin" type="button" disabled={pageCourante === 0} onClick={() => setPage(pageCourante - 1)}>Précédent</button>
              <button className="bouton bouton--secondaire bouton--admin" type="button" disabled={pageCourante >= pages - 1} onClick={() => setPage(pageCourante + 1)}>Suivant</button>
            </div>
          </nav>
        )}
      </TableauAdmin>

      <ToastAdmin toast={toast} onFermer={fermerToast} />
    </div>
  );
}
