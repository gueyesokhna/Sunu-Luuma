// Commandes et ventes d'EXEMPLE, reprises de la maquette. À remplacer par les vraies données du serveur.
import { ajouterJours, jourCourt } from "../dates.js";
import { COMMISSION } from "./produitsVendeur.js";

const MINUTE = 60_000;
const HEURE = 60 * MINUTE;

/** Vie d'une commande : nouvelle → preparation → livraison → livree, ou nouvelle → refusee. */
export const ETATS = {
  nouvelle: { nom: "Nouvelle", page: "", action: "Voir la commande" },
  preparation: { nom: "À préparer", page: "/preparation", action: "Préparer" },
  livraison: { nom: "En cours", page: "/suivi", action: "Suivre" },
  livree: { nom: "Livrée", page: "/suivi", action: "Voir le suivi" },
  refusee: { nom: "Refusée", page: "", action: "Voir le détail" },
};

const ARTICLES = {
  cerave: { nom: "Gamme CeraVe", reference: "BS-0142", prix: 15000, image: "cerave" },
  laneige: { nom: "Lip Laneige", reference: "BS-0118", prix: 5000, image: "lip-laneige" },
  serum: { nom: "Lip sérum", reference: "BS-0121", prix: 1000, image: "lip-serum" },
  chaussures: { nom: "Chaussures tendance", reference: "BS-0096", prix: 9000, image: "chaussures" },
  coffret: { nom: "Coffret de bain", reference: "BS-0087", prix: 3000, image: "coffret-bain" },
};

const article = (id, quantite = 1) => ({
  id, quantite, ...ARTICLES[id], image: `/assets/images/produit-${ARTICLES[id].image}.jpg`,
});

/** Les dates partent de maintenant, pour que l'exemple reste crédible. */
export function creerExemples() {
  const maintenant = Date.now();
  const ilYA = (jours, heure, minute = 0) => ajouterJours(maintenant, -jours).setHours(heure, minute, 0, 0);
  const livree = (numero, jours, cliente, quartier, ...articles) => ({
    numero, etat: "livree", cliente, quartier, articles,
    date: ilYA(jours + 4, 10, 12),
    confirmeeLe: ilYA(jours + 4, 10, 40),
    prepareeLe: ilYA(jours + 4, 14, 5),
    ramassage: { mode: "boutique", creneau: "15 h – 17 h", fin: ilYA(jours + 4, 17) },
    livraisonPrevue: ilYA(jours, 12),
    livreeLe: ilYA(jours, 11, 20),
  });

  return {
    solde: 64400,
    versements: [
      { id: "exemple-2", date: ilYA(3, 9), montant: 50000 },
      { id: "exemple-1", date: ilYA(14, 9), montant: 30000 },
    ],
    commandes: [
      { numero: "SL-24817", etat: "nouvelle", date: maintenant - 12 * MINUTE, cliente: "Penda K.", quartier: "Keur Gorgui", articles: [article("cerave")] },
      { numero: "SL-24809", etat: "nouvelle", date: maintenant - HEURE, cliente: "Khady S.", quartier: "Parcelles Assainies", articles: [article("laneige"), article("serum")] },
      { numero: "SL-24795", etat: "nouvelle", date: maintenant - 3 * HEURE, cliente: "Mariama B.", quartier: "Médina", articles: [article("chaussures")] },
      { numero: "SL-24771", etat: "preparation", date: ilYA(1, 9, 48), confirmeeLe: ilYA(1, 10, 15), cliente: "Awa D.", quartier: "Sicap Liberté", articles: [article("coffret", 2)] },
      {
        numero: "SL-24742", etat: "livraison", date: ilYA(2, 11, 20), cliente: "Sokhna M.", quartier: "Ouakam", articles: [article("chaussures")],
        confirmeeLe: ilYA(2, 11, 45), prepareeLe: ilYA(2, 14, 10), livraisonPrevue: ilYA(-1, 12),
        ramassage: { mode: "boutique", creneau: "15 h – 17 h", fin: ilYA(2, 17) },
      },
      livree("SL-24611", 1, "Ndeye F.", "Mermoz", article("laneige", 2)),
      livree("SL-24580", 4, "Coumba T.", "Yoff", article("cerave")),
      livree("SL-24502", 6, "Aminata G.", "Grand Dakar", article("chaussures")),
      livree("SL-24467", 8, "Fatou N.", "Point E", article("coffret")),
    ],
  };
}

const CUMUL_SEMAINE = { commandes: 7, brut: 48300, retours: 0 };
const CUMUL_MOIS = { commandes: 24, brut: 202700, retours: 0 };
const CUMUL_ANNEE = { commandes: 171, brut: 1486400, retours: 18000 };

/** Périodes du récapitulatif : semaine, mois et année en cours. */
export function creerPeriodes(date = new Date()) {
  const mois = new Intl.DateTimeFormat("fr-FR", { month: "long" }).format(date);
  return [
    { id: "semaine", nom: "Cette semaine", titre: "de la semaine", ...CUMUL_SEMAINE },
    { id: "mois", nom: mois[0].toUpperCase() + mois.slice(1), titre: /^[ao]/.test(mois) ? `d'${mois}` : `de ${mois}`, ...CUMUL_MOIS },
    { id: "annee", nom: String(date.getFullYear()), titre: `de ${date.getFullYear()}`, ...CUMUL_ANNEE },
  ];
}

/** Ce que paie la cliente, la part de Sunu Luuma, et ce que reçoit le vendeur. */
export function calculerGain(articles) {
  const brut = articles.reduce((total, { prix, quantite }) => total + prix * quantite, 0);
  const commission = Math.round(brut * COMMISSION);
  return { brut, commission, net: brut - commission };
}

export const compterArticles = (articles) => articles.reduce((total, { quantite }) => total + quantite, 0);

/** Une commande se confirme avant 18 h ; reçue après 15 h, avant 18 h le lendemain. */
export const heureLimite = (date) =>
  ajouterJours(date, new Date(date).getHours() >= 15 ? 1 : 0).setHours(18, 0, 0, 0);

/** « À confirmer avant 18 h aujourd'hui » */
export function quandLimite(limite, maintenant = Date.now()) {
  if (limite < maintenant) return "Délai de confirmation dépassé";
  const memeJour = new Date(limite).getDate() === new Date(maintenant).getDate();
  return `À confirmer avant 18\u00a0h ${memeJour ? "aujourd'hui" : "demain"}`;
}

/** « À confirmer avant 18 h (3 h 28 restantes) » */
export function delaiRestant(limite, maintenant = Date.now()) {
  const minutes = Math.floor((limite - maintenant) / MINUTE);
  if (minutes < 0 || minutes >= 12 * 60) return quandLimite(limite, maintenant);
  const reste = minutes < 60
    ? `${minutes}\u00a0min`
    : `${Math.floor(minutes / 60)}\u00a0h\u00a0${String(minutes % 60).padStart(2, "0")}`;
  return `À confirmer avant 18\u00a0h (${reste} restantes)`;
}

/** Façons de remettre le colis, selon l'heure qu'il est. */
export function creerCreneaux(quartier, maintenant = new Date()) {
  const passage = (jours, debut, fin) => ({
    id: `${jours}-${debut}`,
    titre: `${jours ? "Demain" : "Aujourd'hui"} · ${debut}\u00a0h – ${fin}\u00a0h`,
    texte: `Ramassage à la boutique${quartier ? ` (${quartier})` : ""}`,
    ramassage: {
      mode: "boutique",
      creneau: `${debut}\u00a0h – ${fin}\u00a0h`,
      fin: ajouterJours(maintenant, jours).setHours(fin, 0, 0, 0),
    },
  });

  return [
    ...(maintenant.getHours() < 15 ? [passage(0, 15, 17), passage(1, 9, 12)] : [passage(1, 9, 12), passage(1, 15, 17)]),
    {
      id: "relais",
      titre: "Déposer au point relais",
      texte: "Point relais Sunu Luuma · Liberté 6",
      ramassage: { mode: "relais", fin: ajouterJours(maintenant, 1).setHours(18, 0, 0, 0) },
    },
  ];
}

/**
 * Où en est le colis : titre, précision, et étapes de la chronologie.
 * Démonstration : sans serveur, le colis est réputé remis au livreur à la fin du créneau choisi.
 */
export function suivreColis({ ramassage: { mode, creneau, fin }, livreeLe }, maintenant = Date.now()) {
  const relais = mode === "relais";
  if (livreeLe) return { titre: "Commande livrée", remise: fin };
  if (maintenant >= fin) return { titre: "En cours de livraison", remise: fin };
  return relais
    ? { titre: "À déposer au point relais", attente: `Liberté 6, avant ${jourCourt(fin)} à 18\u00a0h` }
    : { titre: "En attente du livreur", attente: `Passage prévu ${jourCourt(fin)}, ${creneau}` };
}
