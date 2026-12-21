const ecrire = (date, options) => new Intl.DateTimeFormat("fr-FR", options).format(new Date(date));
const majuscule = (texte) => texte[0].toUpperCase() + texte.slice(1);

/** « samedi 12 décembre » */
export const jourLong = (date) => ecrire(date, { weekday: "long", day: "numeric", month: "long" });
/** « Samedi 12 décembre » */
export const jourTitre = (date) => majuscule(jourLong(date));
/** « sam. 12 déc. » */
export const jourCourt = (date) => ecrire(date, { weekday: "short", day: "numeric", month: "short" });
/** « 9 déc. 2026 » */
export const jourAnnee = (date) => ecrire(date, { day: "numeric", month: "short", year: "numeric" });
/** « Mer. 9 déc. · 14:32 » */
export const jourHeure = (date) =>
  `${majuscule(jourCourt(date))} · ${ecrire(date, { hour: "2-digit", minute: "2-digit" })}`;

/** « 15:42 » */
export const heure = (date) => ecrire(date, { hour: "2-digit", minute: "2-digit" });

export const ajouterJours = (date, jours) => {
  const resultat = new Date(date);
  resultat.setDate(resultat.getDate() + jours);
  return resultat;
};

/** « 9 déc. » */
export const jourMois = (date) => ecrire(date, { day: "numeric", month: "short" });
/** « décembre 2026 » */
export const moisAnnee = (date) => ecrire(date, { month: "long", year: "numeric" });
/** « 9 déc. à 14:32 » */
export const jourEtHeure = (date) => `${jourMois(date)} à ${ecrire(date, { hour: "2-digit", minute: "2-digit" })}`;

/** « il y a 12 min », « il y a 3 h », « il y a 2 jours », « il y a 3 mois », « il y a 1 an » */
export function depuis(date) {
  const minutes = Math.max(1, Math.floor((Date.now() - date) / 60_000));
  if (minutes < 60) return `il y a ${minutes}\u00a0min`;
  const heures = Math.floor(minutes / 60);
  if (heures < 24) return `il y a ${heures}\u00a0h`;
  const jours = Math.floor(heures / 24);
  if (jours < 30) return `il y a ${jours}\u00a0jour${jours > 1 ? "s" : ""}`;
  if (jours < 365) return `il y a ${Math.floor(jours / 30.5) || 1}\u00a0mois`;
  const ans = Math.floor(jours / 365);
  return `il y a ${ans}\u00a0an${ans > 1 ? "s" : ""}`;
}
