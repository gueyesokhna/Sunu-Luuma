import {
  DERNIERES_COMMANDES, MEILLEURES_BOUTIQUES, STATUTS_COMMANDE, TACHES, TAUX_COMMISSION, VENDEUSES_ACTIVES, VENTES_SEMAINE,
} from "../../data/admin.js";
import { formaterNombre, formaterPrix } from "../../formaterPrix.js";

// Rapport PDF d'une page, écrit à la main : pas de bibliothèque à charger pour quelques lignes de texte.
// Police standard Helvetica (WinAnsi) : les accents français y sont, un caractère = un octet.

const nettoyer = (texte) => texte
  .replace(/[\u2018\u2019]/g, "'")
  .replace(/[\u202f\u00a0]/g, " ")
  .replace(/[^\x20-\xff]/g, "")
  .replace(/[\\()]/g, (caractere) => `\\${caractere}`);

function construirePdf(lignes) {
  const flux = ["BT"];
  for (const { texte, x = 56, y, taille = 11, gras } of lignes) {
    flux.push(`/${gras ? "F2" : "F1"} ${taille} Tf 1 0 0 1 ${x} ${y} Tm (${nettoyer(texte)}) Tj`);
  }
  flux.push("ET");
  const contenu = flux.join("\n");

  const objets = [
    "<< /Type /Catalog /Pages 2 0 R >>",
    "<< /Type /Pages /Kids [3 0 R] /Count 1 >>",
    "<< /Type /Page /Parent 2 0 R /MediaBox [0 0 595 842] /Resources << /Font << /F1 4 0 R /F2 5 0 R >> >> /Contents 6 0 R >>",
    "<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica /Encoding /WinAnsiEncoding >>",
    "<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold /Encoding /WinAnsiEncoding >>",
    `<< /Length ${contenu.length} >>\nstream\n${contenu}\nendstream`,
  ];

  let pdf = "%PDF-1.4\n";
  const positions = objets.map((objet, index) => {
    const position = pdf.length;
    pdf += `${index + 1} 0 obj\n${objet}\nendobj\n`;
    return position;
  });
  const debutTable = pdf.length;
  pdf += `xref\n0 ${objets.length + 1}\n0000000000 65535 f \n`;
  pdf += positions.map((position) => `${String(position).padStart(10, "0")} 00000 n \n`).join("");
  pdf += `trailer\n<< /Size ${objets.length + 1} /Root 1 0 R >>\nstartxref\n${debutTable}\n%%EOF`;

  return Uint8Array.from(pdf, (caractere) => caractere.charCodeAt(0));
}

/** Télécharge le rapport du tableau de bord pour la période affichée. */
export function telechargerRapport({ periode, admin, aTraiter }) {
  const date = new Intl.DateTimeFormat("fr-FR", { dateStyle: "long", timeStyle: "short" }).format(new Date());
  const lignes = [];
  let y = 786;
  const ajouter = (texte, options = {}) => {
    lignes.push({ texte, y, ...options });
    y -= options.espace ?? 18;
  };
  const colonnes = (valeurs, positions, options) => {
    valeurs.forEach((texte, index) => lignes.push({ texte, x: positions[index], y, ...options }));
    y -= 18;
  };

  ajouter("Sunu Luuma · Rapport du tableau de bord", { taille: 18, gras: true, espace: 24 });
  ajouter(`Période : ${periode.onglet} · édité le ${date} par ${admin.nom}`, { taille: 10, espace: 34 });

  ajouter("Indicateurs", { taille: 13, gras: true, espace: 22 });
  ajouter(`${periode.libelleVentes} : ${formaterPrix(periode.ventes)}`);
  ajouter(`Commission Sunu Luuma (${TAUX_COMMISSION * 100} %) : ${formaterPrix(periode.ventes * TAUX_COMMISSION)}`);
  ajouter(`Commandes : ${formaterNombre(periode.commandes)}`);
  ajouter(`Vendeuses actives : ${VENDEUSES_ACTIVES}`, { espace: 30 });

  ajouter("Ventes des 7 derniers jours", { taille: 13, gras: true, espace: 22 });
  for (const { jour, montant } of VENTES_SEMAINE) colonnes([jour[0].toUpperCase() + jour.slice(1), formaterPrix(montant)], [56, 200]);
  y -= 12;

  ajouter("À traiter", { taille: 13, gras: true, espace: 22 });
  for (const { titre, rubrique } of TACHES) colonnes([titre, String(aTraiter[rubrique])], [56, 260]);
  y -= 12;

  ajouter("Dernières commandes", { taille: 13, gras: true, espace: 22 });
  colonnes(["N°", "Cliente", "Boutique", "Total", "Statut"], [56, 140, 260, 380, 470], { gras: true, taille: 10 });
  for (const { numero, cliente, boutique, total, statut } of DERNIERES_COMMANDES) {
    colonnes([numero, cliente, boutique, formaterPrix(total), STATUTS_COMMANDE[statut].libelle], [56, 140, 260, 380, 470], { taille: 10 });
  }
  y -= 12;

  ajouter("Meilleures boutiques · 30 jours", { taille: 13, gras: true, espace: 22 });
  MEILLEURES_BOUTIQUES.forEach(({ nom, ventes }, index) => {
    colonnes([`${index + 1}. ${nom}`, formaterPrix(ventes), `Commission : ${formaterPrix(ventes * TAUX_COMMISSION)}`], [56, 220, 340]);
  });

  const lien = document.createElement("a");
  lien.href = URL.createObjectURL(new Blob([construirePdf(lignes)], { type: "application/pdf" }));
  lien.download = `sunu-luuma-rapport-${periode.id}-${new Date().toISOString().slice(0, 10)}.pdf`;
  lien.click();
  setTimeout(() => URL.revokeObjectURL(lien.href), 1000);
}
