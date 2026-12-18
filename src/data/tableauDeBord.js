// Chiffres d'EXEMPLE, repris de la maquette. À remplacer par les vraies données du serveur.
export const VENTES_DE_LA_SEMAINE = [
  { jour: "lundi", montant: 4000 },
  { jour: "mardi", montant: 6100 },
  { jour: "mercredi", montant: 3300 },
  { jour: "jeudi", montant: 8100 },
  { jour: "vendredi", montant: 6600 },
  { jour: "samedi", montant: 11400 },
  { jour: "dimanche", montant: 8800 },
];

export const PERIODES = [
  {
    id: "jour", nom: "Aujourd'hui", phrase: "aujourd'hui",
    ventes: 8800, commandes: 1, visites: 214, evolution: { ventes: "+5 %", commandes: "+1", visites: "+9 %" },
  },
  {
    id: "semaine", nom: "7 jours", phrase: "cette semaine",
    ventes: VENTES_DE_LA_SEMAINE.reduce((total, { montant }) => total + montant, 0),
    commandes: 7, visites: 1380, evolution: { ventes: "+12 %", commandes: "+4", visites: "+18 %" },
  },
  {
    id: "mois", nom: "30 jours", phrase: "ces 30 derniers jours",
    ventes: 186500, commandes: 27, visites: 5240, evolution: { ventes: "+8 %", commandes: "+6", visites: "+11 %" },
  },
];

export const AVIS = { moyenne: "4,8", nombre: 320 };
