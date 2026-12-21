// Données de démonstration de l'espace administration, reprises des maquettes Figma.
// À remplacer par l'API quand le serveur existera.
import { PRODUITS } from "./produits.js";

/** Compte de démonstration : aucun SMS ne part, tout code à 4 chiffres est accepté. */
export const ADMIN_DEMO = {
  nom: "Awa Sarr",
  role: "Administratrice",
  telephone: "77 645 32 10",
  motDePasse: "Sunu2026",
};

export const initiales = (nom) => nom.split(" ").map((mot) => mot[0]).join("").slice(0, 2).toUpperCase();

/** « 77 645 32 10 » → « +221 77 ••• •• 10 » */
export const masquerTelephone = (telephone) => `+221 ${telephone.slice(0, 2)} ••• •• ${telephone.slice(-2)}`;

/** Éléments en attente, par rubrique. Le menu et « À traiter » en affichent le nombre. */
export const A_TRAITER = { vendeuses: 4, produits: 7, questions: 5, retours: 2, support: 3 };

/** `iconeActive` : variante bordeaux de la rubrique ouverte. `rubrique` : clé du nombre « à traiter ». */
export const MENU_ADMIN = [
  { chemin: "/admin", libelle: "Tableau de bord", icone: "menu-statistiques", iconeActive: "kpi-statistiques", fin: true },
  { chemin: "/admin/vendeuses", libelle: "Vendeuses", icone: "menu-boutique", iconeActive: "kpi-boutique", rubrique: "vendeuses" },
  { chemin: "/admin/produits", libelle: "Produits", icone: "menu-etiquette", iconeActive: "menu-etiquette-actif", rubrique: "produits" },
  { chemin: "/admin/commandes", libelle: "Commandes", icone: "menu-colis", iconeActive: "kpi-colis" },
  { chemin: "/admin/questions", libelle: "Questions et avis", icone: "menu-question", iconeActive: "menu-question-actif", rubrique: "questions" },
  { chemin: "/admin/retours", libelle: "Retours et litiges", icone: "menu-retour", iconeActive: "menu-retour-actif", rubrique: "retours" },
  { chemin: "/admin/paiements", libelle: "Paiements", icone: "menu-portefeuille", iconeActive: "kpi-portefeuille" },
  { chemin: "/admin/support", libelle: "Support", icone: "menu-aide", iconeActive: "menu-aide-actif", rubrique: "support" },
  { chemin: "/admin/parametres", libelle: "Paramètres", icone: "menu-reglages", iconeActive: "menu-reglages-actif" },
];

export const TACHES = [
  { chemin: "/admin/vendeuses", titre: "Demandes de vendeuses", detail: "Dossiers à valider", icone: "tache-boutique", rubrique: "vendeuses" },
  { chemin: "/admin/produits", titre: "Produits à modérer", detail: "Avant publication", icone: "tache-etiquette", rubrique: "produits" },
  { chemin: "/admin/questions", titre: "Questions et avis", detail: "À relire avant publication", icone: "tache-question", rubrique: "questions" },
  { chemin: "/admin/retours", titre: "Retours et litiges", detail: "Garantie de retour", icone: "tache-retour", rubrique: "retours" },
  { chemin: "/admin/support", titre: "Demandes de support", detail: "Via « Besoin d'aide ? »", icone: "tache-aide", rubrique: "support" },
];

/** Indicateurs par période. Les vendeuses actives se comptent toujours sur le mois. */
export const PERIODES = [
  { id: "jour", onglet: "Aujourd'hui", resume: "aujourd'hui", ventes: 236000, libelleVentes: "Ventes du jour", commandes: 18 },
  { id: "semaine", onglet: "7 jours", resume: "sur les 7 derniers jours", ventes: 1210000, libelleVentes: "Ventes sur 7 jours", commandes: 84 },
  { id: "mois", onglet: "30 jours", resume: "sur les 30 derniers jours", ventes: 4820000, libelleVentes: "Ventes du mois", commandes: 312 },
];

export const TAUX_COMMISSION = 0.1;
export const EVOLUTION = { ventes: "+12 %", commission: "+12 %", commandes: "+8 %", vendeuses: "+5 ce mois" };
export const VENDEUSES_ACTIVES = 48;

/** Ventes des 7 derniers jours, du plus ancien au plus récent. */
export const VENTES_SEMAINE = [
  { jour: "vendredi", montant: 106000 },
  { jour: "samedi", montant: 189000 },
  { jour: "dimanche", montant: 130000 },
  { jour: "lundi", montant: 94000 },
  { jour: "mardi", montant: 147000 },
  { jour: "mercredi", montant: 165000 },
  { jour: "jeudi", montant: 236000 },
];

export const STATUTS_COMMANDE = {
  nouvelle: { libelle: "Nouvelle", classe: "badge--nouvelle" },
  "en-cours": { libelle: "En cours", classe: "" },
  livree: { libelle: "Livrée", classe: "badge--livree" },
  annulee: { libelle: "Annulée", classe: "badge--annulee" },
};

export const DERNIERES_COMMANDES = [
  { numero: "SL-24817", cliente: "Penda Kane", boutique: "Beauty Shop", total: 21500, statut: "nouvelle" },
  { numero: "SL-24809", cliente: "Khady Sarr", boutique: "Beauty Shop", total: 8500, statut: "nouvelle" },
  { numero: "SL-24801", cliente: "Ndèye Fall", boutique: "Anita Hijab", total: 6000, statut: "en-cours" },
  { numero: "SL-24795", cliente: "Mariama Ba", boutique: "VIP Store", total: 11000, statut: "en-cours" },
  { numero: "SL-24788", cliente: "Aïda Diallo", boutique: "Zahra Skin", total: 5500, statut: "livree" },
];

export const MEILLEURES_BOUTIQUES = [
  { id: "beauty-shop", nom: "Beauty Shop", ventes: 1240000, photo: "admin-boutique-cerave" },
  { id: "anita-hijab", nom: "Anita Hijab", ventes: 860000, photo: "admin-boutique-voiles" },
  { id: "zahra-skin", nom: "Zahra Skin", ventes: 640000, photo: "admin-boutique-coffret" },
  { id: "vip-store", nom: "VIP Store", ventes: 520000, photo: "admin-boutique-sac" },
];

/** Raccourcis de la recherche globale. */
export const SUGGESTIONS = [
  { chemin: "/admin/commandes/SL-24817", titre: "SL-24817 · Penda Kane", detail: "Commande · Beauty Shop · livrée", icone: "suggestion-colis" },
  { chemin: "/admin/vendeuses/teranga-bijoux", titre: "Teranga Bijoux", detail: "Dossier vendeuse · à valider", icone: "tache-boutique" },
  { chemin: "/admin/boutiques/beauty-shop", titre: "Beauty Shop", detail: "Boutique active · Khadija Diaw", icone: "tache-boutique" },
  { chemin: "/admin/boutiques/la-belle-peau", titre: "La Belle Peau", detail: "Boutique suspendue · Aminata Fall", icone: "suggestion-alerte" },
];

export const NOTIFICATIONS_ADMIN = [
  { id: "dossier-teranga", chemin: "/admin/vendeuses/teranga-bijoux", titre: "Nouveau dossier : Teranga Bijoux", quand: "il y a 2 h", icone: "tache-boutique" },
  { id: "question-signalee", chemin: "/admin/questions", titre: "Question signalée : contact direct demandé", quand: "il y a 12 min", icone: "tache-question" },
  { id: "retour-0142", chemin: "/admin/retours", titre: "Retour ouvert : RT-0142", quand: "hier", icone: "tache-retour" },
];

/* ---------- Vendeuses ---------- */

/** Dossiers d'inscription reçus, du plus ancien au plus récent. Les photos viennent de public/assets/images. */
export const DOSSIERS = [
  {
    id: "ndeye-voiles", boutique: "Ndèye Voiles", categorie: "Voiles & accessoires", filtre: "Mode", ville: "Guédiawaye", zone: "Guédiawaye",
    responsable: "Ndèye Gaye", photo: "admin-profil-ndeye-gaye", telephone: "+221 70 914 22 63", recuLe: "8 déc.", complet: false,
    relance: "Ndèye Gaye doit ajouter sa pièce d'identité.",
  },
  {
    id: "karite-dor", boutique: "Karité d'Or", categorie: "Soins & beauté", filtre: "Beauté", ville: "Pikine", zone: "Pikine",
    responsable: "Seynabou Diop", photo: "admin-profil-seynabou-diop", telephone: "+221 78 552 90 17", recuLe: "9 déc.", complet: true,
    recuDetail: "9 décembre 2026 à 08:02", zonesLivraison: "Dakar Banlieue, Dakar Centre", moyen: "Orange Money",
    description: "Beurre de karité pur, savons noirs et huiles végétales préparés à Pikine, pour le visage, le corps et les cheveux.",
    produits: [
      { nom: "Coffret soins visage", prix: 4500, photo: "admin-produit-coffret" },
      { nom: "Lip sérum hydratant", prix: 3000, photo: "admin-produit-lipserum" },
      { nom: "Crème hydratante", prix: 6500, photo: "admin-produit-cerave" },
    ],
    controles: [
      { texte: "Identité vérifiée", ok: true },
      { texte: "Numéro vérifié par SMS", ok: true },
      { texte: "Produits conformes à la charte", ok: true },
      { texte: "Composition à préciser sur les fiches", ok: false },
    ],
  },
  {
    id: "coumba-couture", boutique: "Coumba Couture", categorie: "Mode & vêtements", filtre: "Mode", ville: "Thiès", zone: "Rufisque",
    responsable: "Coumba Ndiaye", photo: "admin-profil-coumba-ndiaye", telephone: "+221 76 238 11 04", recuLe: "9 déc.", complet: true,
    recuDetail: "9 décembre 2026 à 10:37", zonesLivraison: "Hors Dakar, Dakar Centre", moyen: "Wave",
    description: "Ensembles en wax et tenues de cérémonie cousus sur mesure à Thiès. Retouches offertes sur chaque commande.",
    produits: [
      { nom: "Ensemble wax 2 pièces", prix: 22000, photo: "admin-produit-ensemble" },
      { nom: "Voile Pashmina uni", prix: 2000, photo: "admin-produit-voiles" },
    ],
    controles: [
      { texte: "Identité vérifiée", ok: true },
      { texte: "Numéro vérifié par SMS", ok: true },
      { texte: "Produits conformes à la charte", ok: true },
    ],
  },
  {
    id: "teranga-bijoux", boutique: "Teranga Bijoux", categorie: "Bijoux & accessoires", filtre: "Bijoux", ville: "Dakar · Plateau", zone: "Dakar",
    responsable: "Fatou Sow", photo: "admin-profil-fatou-sow", telephone: "+221 77 412 58 30", recuLe: "9 déc.", complet: true,
    recuDetail: "9 décembre 2026 à 09:14", zonesLivraison: "Dakar Centre, Dakar Banlieue", moyen: "Wave",
    description: "Bijoux en acier inoxydable et perles, faits main à Dakar. Colliers, bracelets et boucles d'oreilles pour tous les jours et les cérémonies.",
    produits: [
      { nom: "Parure perles dorées", prix: 8000, photo: "admin-produit-bijoux" },
      { nom: "Bracelet jonc acier", prix: 3500, photo: "admin-produit-bijoux" },
      { nom: "Boucles créoles", prix: 2500, photo: "admin-produit-bijoux" },
    ],
    controles: [
      { texte: "Identité vérifiée", ok: true },
      { texte: "Numéro vérifié par SMS", ok: true },
      { texte: "Produits conformes à la charte", ok: true },
      { texte: "Prix à vérifier avant publication", ok: false },
    ],
  },
];

/** Boutiques en ligne, triées par ventes du mois. Sans photo : initiales sur fond sable. */
export const BOUTIQUES_ACTIVES = [
  { id: "beauty-shop", nom: "Beauty Shop", categorie: "Beauté et soins", filtre: "Beauté", zone: "Dakar", responsable: "Khadija Diaw", photoResponsable: "admin-profil-khadija-diaw", logo: "admin-logo-beauty-shop", produits: 24, ventes: 684000 },
  { id: "anita-hijab", nom: "Anita Hijab", categorie: "Mode modeste", filtre: "Mode", zone: "Pikine", responsable: "Anita Mendy", logo: "admin-produit-voiles", produits: 31, ventes: 412000 },
  { id: "zahra-skin", nom: "Zahra Skin", categorie: "Cosmétiques", filtre: "Beauté", zone: "Guédiawaye", responsable: "Zahra Ba", logo: "admin-produit-lipserum", produits: 17, ventes: 298500 },
  { id: "vip-store", nom: "VIP Store", categorie: "Chaussures et accessoires", filtre: "Chaussures", zone: "Dakar", responsable: "Ibrahima Sène", logo: "admin-produit-chaussures", produits: 42, ventes: 256000 },
];

export const BOUTIQUES_SUSPENDUES = [
  {
    id: "la-belle-peau", nom: "La Belle Peau", filtre: "Beauté", zone: "Rufisque", responsable: "Aminata Fall", telephone: "+221 77 ••• •• 48",
    logo: "admin-logo-la-belle-peau", motif: "Commandes non expédiées", depuis: "2 déc.",
    message: "Bonjour Aminata, 3 commandes attendent d'être expédiées. Expédiez-les pour réactiver votre boutique.",
  },
  {
    id: "mode-dakar-style", nom: "Mode Dakar Style", filtre: "Mode", zone: "Dakar", responsable: "Rama Ndiaye", telephone: "+221 77 ••• •• 63",
    logo: "admin-produit-ensemble", motif: "Photos trompeuses", depuis: "6 déc.",
    message: "Bonjour Rama, remplacez les photos signalées par des photos de vos vrais produits pour réactiver votre boutique.",
  },
];

export const STATISTIQUES_VENDEUSES = { actives: 48, nouvellesCeMois: 5, delaiMoyen: "1,5 jour", objectif: "Objectif 2 jours", attenteDepuis: "Depuis 3 jours" };

export const FILTRES_VENDEUSES = [
  { id: "categorie", titre: "Catégorie", options: ["Beauté", "Mode", "Bijoux", "Chaussures"] },
  { id: "zone", titre: "Zone", options: ["Dakar", "Pikine", "Guédiawaye", "Rufisque"] },
];

/* ---------- Produits ---------- */

/** Contrôle automatique : `alerte` signale ce que la vendeuse doit corriger. */
const PRODUITS_MAQUETTE_A_MODERER = [
  { id: "cerave", nom: "Crème hydratante CeraVe", categorie: "Soins & beauté", filtre: "Beauté", boutique: "Beauty Shop", prix: 15000, photo: "admin-produit-cerave" },
  { id: "lip-serum", nom: "Lip sérum hydratant", categorie: "Soins & beauté", filtre: "Beauté", boutique: "Zahra Skin", prix: 9500, photo: "admin-produit-lipserum" },
  { id: "parure", nom: "Parure perles dorées", categorie: "Bijoux", filtre: "Bijoux", boutique: "Teranga Bijoux", prix: 8000, photo: "admin-produit-bijoux" },
  { id: "pashmina", nom: "Voile Pashmina uni", categorie: "Voiles", filtre: "Mode", boutique: "Anita Hijab", prix: 2000, photo: "admin-produit-voiles" },
  { id: "coffret", nom: "Coffret soins visage", categorie: "Soins & beauté", filtre: "Beauté", boutique: "Beauty Shop", prix: 4500, photo: "admin-produit-coffret" },
  { id: "baskets", nom: "Baskets toile", categorie: "Chaussures", filtre: "Chaussures", boutique: "VIP Store", prix: 18000, photo: "admin-produit-chaussures", alerte: "Photo floue à remplacer" },
  { id: "ensemble-wax", nom: "Ensemble wax 2 pièces", categorie: "Mode", filtre: "Mode", boutique: "Coumba Couture", prix: 22000, photo: "admin-produit-ensemble" },
];

export const PRODUITS_PUBLIES = [
  { id: "p-cerave", nom: "Crème hydratante CeraVe 340 g", boutique: "Beauty Shop", prix: 9500, publieLe: "4 déc.", ventes: 38, photo: "admin-produit-cerave", filtre: "Beauté" },
  { id: "p-mousseline", nom: "Voile en mousseline · lot de 3", boutique: "Anita Hijab", prix: 7500, publieLe: "3 déc.", ventes: 26, photo: "admin-produit-voiles", filtre: "Mode" },
  { id: "p-baskets", nom: "Baskets en toile blanche", boutique: "VIP Store", prix: 15000, publieLe: "1 déc.", ventes: 19, photo: "admin-produit-chaussures", filtre: "Chaussures" },
  { id: "p-parure", nom: "Parure dorée Teranga", boutique: "Teranga Bijoux", prix: 12000, publieLe: "28 nov.", ventes: 11, photo: "admin-produit-bijoux", filtre: "Bijoux" },
  { id: "p-sandales", nom: "Sandales en cuir tressé", boutique: "VIP Store", prix: 8000, publieLe: "27 nov.", ventes: 9, photo: "admin-produit-sandales", filtre: "Chaussures" },
];

export const PRODUITS_REFUSES = [
  { id: "r-wax", nom: "Ensemble wax deux pièces", boutique: "Mode Dakar Style", prix: 22000, motif: "Photo différente du produit réel", refuseLe: "6 déc.", photo: "admin-produit-ensemble", filtre: "Mode" },
  { id: "r-meches", nom: "Mèches brésiliennes 24 pouces", boutique: "Zahra Skin", prix: 18000, motif: "Description incomplète", refuseLe: "5 déc.", photo: "admin-produit-cheveux", filtre: "Beauté" },
  { id: "r-oud", nom: "Coffret parfum « Oud »", boutique: "La Belle Peau", prix: 0, motif: "Prix incohérent (0 F)", refuseLe: "2 déc.", photo: "admin-produit-coffret", filtre: "Beauté" },
];

/** Produits du catalogue acheteur, publiés avant ceux de la maquette : mêmes noms, boutiques, prix et photos que côté acheteur. */
const MOIS = ["janv.", "févr.", "mars", "avr.", "mai", "juin", "juil.", "août", "sept.", "oct.", "nov.", "déc."];
const rubriqueDe = ({ rayon, types = [] }) => {
  if (rayon === "soins") return "Beauté";
  if (rayon === "accessoires") return types.includes("bijoux") ? "Bijoux" : "Mode";
  return types.includes("chaussures") ? "Chaussures" : "Mode";
};
const nombreAvis = (avis) => (avis.endsWith("k") ? parseFloat(avis.replace(",", ".")) * 1000 : Number(avis));
const PUBLIES_CATALOGUE = PRODUITS.map((produit, rang) => {
  const jour = new Date(2026, 10, 26 - rang);
  return {
    id: `c-${produit.id}`, nom: produit.nom, boutique: produit.boutique, prix: produit.prix,
    publieLe: `${jour.getDate()} ${MOIS[jour.getMonth()]}`, ventes: Math.max(1, Math.round(nombreAvis(produit.avis) / 12)),
    photo: produit.image.replace("/assets/images/", "").replace(/\.\w+$/, ""), filtre: rubriqueDe(produit),
  };
});
/** Autres produits du UI Kit, en attente de relecture avec les photos du catalogue acheteur. */
const IDS_UI_KIT = ["lip-laneige", "evoluderm", "soins-cheveux", "coffret-bain", "voiles-pashmina", "sac", "bijoux", "ensemble", "chaussures", "sandales"];
const categorieDe = ({ rayon, types = [] }) => (rayon === "soins" ? "Soins & beauté" : rayon === "voiles" ? "Voiles"
  : types.includes("bijoux") ? "Bijoux" : types.includes("sacs") ? "Sacs" : types.includes("chaussures") ? "Chaussures" : "Mode");
export const PRODUITS_A_MODERER = [
  ...PRODUITS_MAQUETTE_A_MODERER,
  ...IDS_UI_KIT.map((id) => PRODUITS.find((produit) => produit.id === id)).map((produit) => ({
    id: `ui-${produit.id}`, nom: produit.nom, categorie: categorieDe(produit), filtre: rubriqueDe(produit), boutique: produit.boutique,
    prix: produit.prix, photo: produit.image.replace("/assets/images/", "").replace(/\.\w+$/, ""),
  })),
];

export const PRODUITS_PUBLIES_TOUS = [...PRODUITS_PUBLIES, ...PUBLIES_CATALOGUE];

/** Produits refusés au total sur la plateforme : le tableau n'en montre que les plus récents. */
export const TOTAUX_PRODUITS = { refuses: 9 };

export const FILTRES_PRODUITS = [
  { id: "categorie", titre: "Catégorie", options: ["Beauté", "Mode", "Bijoux", "Chaussures"] },
  { id: "prix", titre: "Prix", options: ["Moins de 5 000 F", "5 000 à 15 000 F", "Plus de 15 000 F"] },
];

export const dansTranchePrix = (prix, tranche) => ({
  "Moins de 5 000 F": prix < 5000,
  "5 000 à 15 000 F": prix >= 5000 && prix <= 15000,
  "Plus de 15 000 F": prix > 15000,
})[tranche];

/* ---------- Commandes ---------- */


/** Totaux par statut sur 30 jours ; la liste n'en montre que les plus récentes. */
export const TOTAUX_COMMANDES = { toutes: 312, nouvelle: 12, "en-cours": 18, livree: 274, annulee: 8 };

/** `jour` : jour de décembre, le 9 étant « aujourd'hui » dans la démonstration. */
export const COMMANDES = [
  { numero: "SL-24817", jour: 9, cliente: "Penda Kane", boutique: "Beauty Shop +1", articles: 3, total: 21500, paiement: "Wave", zone: "Dakar Centre", statut: "nouvelle" },
  { numero: "SL-24809", jour: 9, cliente: "Khady Sarr", boutique: "Beauty Shop", articles: 1, total: 8500, paiement: "Orange Money", zone: "Dakar Centre", statut: "nouvelle" },
  { numero: "SL-24801", jour: 9, cliente: "Ndèye Fall", boutique: "Anita Hijab", articles: 3, total: 6000, paiement: "Wave", zone: "Banlieue", statut: "en-cours" },
  { numero: "SL-24795", jour: 9, cliente: "Mariama Ba", boutique: "VIP Store", articles: 1, total: 11000, paiement: "Carte", zone: "Dakar Centre", statut: "en-cours" },
  { numero: "SL-24788", jour: 9, cliente: "Aïda Diallo", boutique: "Zahra Skin", articles: 1, total: 5500, paiement: "Wave", zone: "Banlieue", statut: "livree" },
  { numero: "SL-24772", jour: 9, cliente: "Fatou Mbaye", boutique: "Coumba Couture", articles: 2, total: 25000, paiement: "Orange Money", zone: "Hors Dakar", statut: "livree" },
  { numero: "SL-24760", jour: 8, cliente: "Rokhaya Sy", boutique: "Beauty Shop", articles: 2, total: 19500, paiement: "Wave", zone: "Dakar Centre", statut: "livree" },
  { numero: "SL-24751", jour: 8, cliente: "Astou Ndoye", boutique: "VIP Store", articles: 1, total: 18500, paiement: "Orange Money", zone: "Banlieue", statut: "annulee" },
  { numero: "SL-24746", jour: 8, cliente: "Aïssatou Diallo", boutique: "Beauty Shop +1", articles: 3, total: 21500, paiement: "Wave", zone: "Dakar Centre", statut: "livree" },
  { numero: "SL-24739", jour: 8, cliente: "Ndèye Sarr", boutique: "Beauty Shop", articles: 1, total: 8500, paiement: "Orange Money", zone: "Dakar Centre", statut: "livree" },
  { numero: "SL-24731", jour: 7, cliente: "Bineta Faye", boutique: "Anita Hijab", articles: 3, total: 6000, paiement: "Wave", zone: "Banlieue", statut: "livree" },
  { numero: "SL-24724", jour: 7, cliente: "Khady Mbaye", boutique: "VIP Store", articles: 1, total: 11000, paiement: "Carte", zone: "Dakar Centre", statut: "livree" },
  { numero: "SL-24716", jour: 6, cliente: "Rokhaya Gning", boutique: "Zahra Skin", articles: 1, total: 5500, paiement: "Wave", zone: "Banlieue", statut: "livree" },
  { numero: "SL-24703", jour: 5, cliente: "Maimouna Cissé", boutique: "Coumba Couture", articles: 2, total: 25000, paiement: "Orange Money", zone: "Hors Dakar", statut: "livree" },
  { numero: "SL-24695", jour: 4, cliente: "Dieynaba Kâ", boutique: "Beauty Shop", articles: 2, total: 19500, paiement: "Wave", zone: "Dakar Centre", statut: "livree" },
  { numero: "SL-24688", jour: 3, cliente: "Sokhna Mbengue", boutique: "VIP Store", articles: 1, total: 18500, paiement: "Orange Money", zone: "Banlieue", statut: "livree" },
];

export const AUJOURDHUI_DEMO = 9;

export const FILTRES_COMMANDES = [
  { id: "periode", titre: "Période", options: ["Aujourd'hui", "7 jours", "30 jours"], unique: true },
  { id: "paiement", titre: "Paiement", options: ["Wave", "Orange Money", "Carte"] },
];

/* ---------- Détail d'une commande ---------- */

/** Frais de livraison par zone, comme au panier (catalogue.js). */
export const FRAIS_LIVRAISON = { "Dakar Centre": 2500, Banlieue: 1500, "Hors Dakar": 3000 };

/** Moyen de versement de chaque boutique. */
export const VERSEMENT_BOUTIQUES = {
  "Beauty Shop": "Wave", "Anita Hijab": "Orange Money", "VIP Store": "Wave", "Zahra Skin": "Orange Money", "Coumba Couture": "Wave",
};

/** Article type de chaque boutique, pour les commandes de démonstration sans détail. */
const ARTICLE_BOUTIQUE = {
  "Beauty Shop": { nom: "Crème hydratante CeraVe", photo: "admin-produit-cerave" },
  "Anita Hijab": { nom: "Voile Pashmina uni", photo: "admin-produit-voiles" },
  "VIP Store": { nom: "Baskets toile", photo: "admin-produit-chaussures" },
  "Zahra Skin": { nom: "Lip sérum hydratant", photo: "admin-produit-lipserum" },
  "Coumba Couture": { nom: "Ensemble wax 2 pièces", photo: "admin-produit-ensemble" },
};

/** Commande à deux boutiques (« Beauty Shop +1 ») de la maquette. */
const ARTICLES_DEUX_BOUTIQUES = [
  { nom: "Crème hydratante CeraVe", boutique: "Beauty Shop", quantite: 1, prix: 15000, photo: "admin-produit-cerave" },
  { nom: "Voile Pashmina uni", boutique: "Anita Hijab", quantite: 2, prix: 2000, photo: "admin-produit-voiles" },
];

const ADRESSES = { "Dakar Centre": "Médina, Dakar", Banlieue: "Pikine, Dakar", "Hors Dakar": "Thiès" };

/** Données de la maquette ; les autres commandes sont complétées par `detailCommande`. */
const DETAILS_COMMANDES = {
  "SL-24817": { heure: "10:32", telephone: "77 318 46 92", adresse: "Cité Keur Gorgui, Dakar", clienteDepuis: "mars 2026" },
};

/** Détail complet d'une commande : articles, frais, versements et coordonnées de la cliente. */
export function detailCommande(numero) {
  const commande = COMMANDES.find((candidate) => candidate.numero === numero);
  if (!commande) return null;
  const n = Number(numero.slice(3));
  const livraison = FRAIS_LIVRAISON[commande.zone];
  const boutique = commande.boutique.replace(" +1", "");
  const articles = commande.boutique.endsWith("+1")
    ? ARTICLES_DEUX_BOUTIQUES
    : [{ ...ARTICLE_BOUTIQUE[boutique], boutique, quantite: commande.articles, prix: (commande.total - livraison) / commande.articles }];
  return {
    heure: `${String(9 + (n % 9)).padStart(2, "0")}:${String((n * 7) % 60).padStart(2, "0")}`,
    telephone: `77 ${numero.slice(3, 6)} ${numero.slice(6, 8)} ${String(commande.jour).padStart(2, "0")}`,
    adresse: ADRESSES[commande.zone],
    clienteDepuis: "2026",
    ...DETAILS_COMMANDES[numero],
    ...commande,
    articles,
    livraison,
  };
}

/* ---------- Questions et avis ---------- */

/** `type` : question, reponse (réponse de la vendeuse) ou avis. `alerte` : contrôle automatique. */
export const QUESTIONS_A_RELIRE = [
  { id: "q-whatsapp", type: "question", produit: "Voile Pashmina uni", boutique: "Anita Hijab", photo: "admin-produit-voiles", auteur: "Ndèye Fall", quand: "il y a 12 min", message: "Vous pouvez me donner votre numéro WhatsApp pour commander directement ?", alerte: "Contact direct demandé" },
  { id: "r-peaux-sensibles", type: "reponse", produit: "Crème hydratante CeraVe", boutique: "Beauty Shop", photo: "admin-produit-cerave", auteur: "Beauty Shop", quand: "il y a 40 min", message: "Le produit convient-il aux peaux sensibles ?", reponse: "Oui, la crème est sans parfum et convient aux peaux sensibles. Elle s’applique matin et soir." },
  { id: "a-baskets", type: "avis", note: 5, produit: "Baskets toile", boutique: "VIP Store", photo: "admin-produit-chaussures", auteur: "Mariama Ba", quand: "il y a 2 h", message: "Très belles baskets, conformes aux photos et livrées en 24 h. Je recommande." },
  { id: "q-peremption", type: "question", produit: "Lip sérum", boutique: "Zahra Skin", photo: "admin-produit-lipserum", auteur: "Aïda Diallo", quand: "il y a 3 h", message: "Quelle est la date de péremption du lot actuel ?" },
  { id: "a-coffret", type: "avis", note: 4, produit: "Coffret soins visage", boutique: "Beauty Shop", photo: "admin-produit-coffret", auteur: "Rokhaya Sy", quand: "il y a 5 h", message: "Joli coffret, l’emballage était un peu abîmé mais les produits sont parfaits." },
];

export const QUESTIONS_PUBLIEES = [
  { id: "p1", type: "avis", note: 5, produit: "Crème CeraVe 340 g", boutique: "Beauty Shop", contenu: "Livraison rapide, produit authentique.", detail: "Penda Kane · ★★★★★", date: "9 déc." },
  { id: "p2", type: "question", produit: "Voile en mousseline", boutique: "Anita Hijab", contenu: "Le tissu est-il transparent ?", detail: "Réponse : non, il est doublé.", date: "8 déc." },
  { id: "p3", type: "avis", note: 4, produit: "Baskets en toile", boutique: "VIP Store", contenu: "Taille un peu petit, prenez une pointure au-dessus.", detail: "Mame Diarra Sy · ★★★★☆", date: "7 déc." },
  { id: "p4", type: "question", produit: "Parure dorée", boutique: "Teranga Bijoux", contenu: "Est-ce que le collier noircit ?", detail: "Réponse : acier inoxydable, il ne noircit pas.", date: "5 déc." },
];

export const QUESTIONS_REFUSEES = [
  { id: "z1", type: "question", produit: "Coffret soin visage", boutique: "Beauty Shop", contenu: "Appelez-moi au 77 … pour moins cher", detail: "Question", motif: "Coordonnées personnelles", date: "9 déc." },
  { id: "z2", type: "avis", note: 1, produit: "Ensemble wax", boutique: "Mode Dakar Style", contenu: "Arnaque !!!", detail: "Avis · ★☆☆☆☆", motif: "Avis sans commande", date: "6 déc." },
];

export const STATISTIQUES_QUESTIONS = { publies: 86, refuses: 6, delai: "35 min" };

export const FILTRES_QUESTIONS = [
  { id: "type", titre: "Type", options: ["Questions", "Avis"] },
  { id: "note", titre: "Note", options: ["5 étoiles", "4 étoiles", "3 et moins"] },
];

export const etoiles = (note) => "★".repeat(note) + "☆".repeat(5 - note);

/* ---------- Retours et litiges ---------- */

/** `statut` : a-trancher ou attente (colis en attente de retour). `motifFiltre` : catégorie du filtre. */
export const RETOURS_OUVERTS = [
  {
    id: "RT-0142", commande: "SL-24795", cliente: "Mariama Ba", boutique: "VIP Store", motif: "Article différent de la photo", motifFiltre: "Non conforme", statut: "a-trancher",
    produit: "Baskets toile", prix: 11000, photo: "admin-produit-chaussures", livreeLe: "9 décembre 2026", demande: "9 décembre · dans le délai",
    message: "La couleur reçue est blanche, alors que la photo montre des baskets roses.",
    photos: ["admin-produit-chaussures", "admin-produit-sandales"],
    reponse: "Erreur de préparation, nous acceptons l’échange contre le bon coloris.",
    echange: "VIP Store envoie le bon coloris.",
  },
  {
    id: "RT-0141", commande: "SL-24801", cliente: "Ndèye Fall", boutique: "Anita Hijab", motif: "Mauvaise taille", motifFiltre: "Taille", statut: "attente",
    produit: "Voile Pashmina uni", prix: 6000, photo: "admin-produit-voiles", livreeLe: "8 décembre 2026", demande: "8 décembre · dans le délai",
    message: "Les voiles sont trop courts pour moi, je voudrais la taille longue.",
    photos: ["admin-produit-voiles"],
    reponse: "Nous échangeons dès réception du colis retourné par le livreur.",
    echange: "Anita Hijab envoie la taille longue.",
  },
];

export const STATUTS_RETOUR = {
  "a-trancher": { libelle: "À trancher", classe: "" },
  attente: { libelle: "Attente colis", classe: "badge--brouillon" },
  echange: { libelle: "Échange proposé", classe: "badge--livree", resolu: "Échange proposé", filtre: "Échange" },
  rembourse: { libelle: "Remboursée", classe: "badge--livree", resolu: "Remboursé", filtre: "Remboursement" },
  rejete: { libelle: "Rejetée", classe: "badge--brouillon", resolu: "Demande rejetée" },
};

export const RETOURS_RESOLUS = [
  { id: "RT-0139", produit: "Sandales en cuir tressé", boutique: "VIP Store", cliente: "Astou Ndiaye", decision: "Échange effectué", classe: "badge--livree", filtre: "Échange", motifFiltre: "Taille", commande: "SL-24688", date: "8 déc." },
  { id: "RT-0136", produit: "Lip sérum nourrissant", boutique: "Zahra Skin", cliente: "Bineta Faye", decision: "Remboursé", classe: "badge--livree", filtre: "Remboursement", motifFiltre: "Produit endommagé", commande: "SL-24716", date: "5 déc." },
  { id: "RT-0131", produit: "Voile en mousseline", boutique: "Anita Hijab", cliente: "Khady Mbaye", decision: "Demande rejetée", classe: "badge--brouillon", motifFiltre: "Non conforme", commande: "SL-24731", date: "2 déc." },
  { id: "RT-0128", produit: "Crème CeraVe 340 g", boutique: "Beauty Shop", cliente: "Ndèye Sarr", decision: "Remboursé", classe: "badge--livree", filtre: "Remboursement", motifFiltre: "Produit endommagé", commande: "SL-24739", date: "29 nov." },
];

export const STATISTIQUES_RETOURS = { resolus: 14, remboursements: 58500, delai: "2 jours" };

export const FILTRES_RETOURS = [
  { id: "motif", titre: "Motif", options: ["Produit endommagé", "Taille", "Non conforme"] },
  { id: "decision", titre: "Décision", options: ["Échange", "Remboursement"] },
];

/* ---------- Paiements et versements ---------- */

export const STATISTIQUES_PAIEMENTS = { encaisse: 4820000, evolution: "+12 %", commission: 482000, verse: 3960000, aVerser: 378000 };

/** `statut` : « verse » ou « programme » (versement lancé depuis la page). */
export const VERSEMENTS = [
  { id: "beauty-shop", boutique: "Beauty Shop", ventes: 1240000, commission: 124000, versement: 1116000, statut: "verse" },
  { id: "anita-hijab", boutique: "Anita Hijab", ventes: 860000, commission: 86000, versement: 774000, statut: "verse" },
  { id: "zahra-skin", boutique: "Zahra Skin", ventes: 640000, commission: 64000, versement: 576000, statut: "programme" },
  { id: "vip-store", boutique: "VIP Store", ventes: 520000, commission: 52000, versement: 468000, statut: "programme" },
];

export const MOYENS_PAIEMENT = [
  { libelle: "Wave", part: 62 },
  { libelle: "Orange Money", part: 27 },
  { libelle: "Carte bancaire", part: 11 },
];

/* ---------- Support ---------- */

/** `demandeur` : « Clientes » ou « Vendeuses » (filtre) ; `heure` : heure du message. */
export const TICKETS_OUVERTS = [
  {
    id: "T-0318", nom: "Mariama Ba", role: "Cliente", demandeur: "Clientes", priorite: "Urgente", sujet: "Où en est ma commande SL-24795 ?", quand: "il y a 8 min", statut: "nouveau",
    contexte: "Commande SL-24795 · VIP Store", telephone: "+221 76 ••• •• 48", heure: "10:24",
    message: "Bonjour, ma commande SL-24795 est indiquée « en cours » depuis hier. Quand vais-je la recevoir ?",
    pied: { libelle: "Voir la commande", chemin: "/admin/commandes/SL-24795" },
  },
  {
    id: "T-0317", nom: "Khadija Diaw", role: "Vendeuse · Beauty Shop", demandeur: "Vendeuses", priorite: "Normale", sujet: "Changer mon numéro Wave de versement", quand: "il y a 1 h", statut: "en-cours",
    contexte: "Boutique Beauty Shop · prochain versement le 15 déc.", telephone: "+221 77 ••• •• 21", heure: "09:47",
    message: "Bonjour, je souhaite changer mon numéro Wave pour recevoir mes prochains versements. Comment faire ?",
    pied: { libelle: "Voir la boutique", chemin: "/admin/boutiques/beauty-shop" },
  },
  {
    id: "T-0316", nom: "Penda Kane", role: "Cliente", demandeur: "Clientes", priorite: "Normale", sujet: "Comment utiliser la garantie de retour ?", quand: "il y a 3 h", statut: "en-cours",
    contexte: "Commande SL-24817 · Beauty Shop", telephone: "+221 78 ••• •• 10", heure: "07:58",
    message: "Bonjour, comment utiliser la garantie de retour ? La teinte du rouge à lèvres reçu ne me convient pas.",
    pied: { libelle: "Voir la commande", chemin: "/admin/commandes/SL-24817" },
  },
];

export const TICKETS_RESOLUS = [
  { id: "T-0314", nom: "Astou Ndiaye", sujet: "Changer l'adresse de livraison", date: "9 déc." },
  { id: "T-0311", nom: "Anita Mendy", sujet: "Date du prochain versement", date: "9 déc." },
  { id: "T-0305", nom: "Bineta Faye", sujet: "Suivi du remboursement RT-0136", date: "6 déc." },
];

export const FILTRES_SUPPORT = [
  { id: "demandeur", titre: "Demandeur", options: ["Clientes", "Vendeuses"] },
  { id: "priorite", titre: "Priorité", options: ["Urgente", "Normale"] },
];

export const STATUTS_TICKET = {
  nouveau: { libelle: "Nouveau", classe: "" },
  "en-cours": { libelle: "En cours", classe: "badge--brouillon" },
  resolu: { libelle: "Résolu", classe: "badge--livree" },
};

/* ---------- Paramètres ---------- */

export const PARAMETRES_DEFAUT = {
  commission: 10,
  paiements: { Wave: true, "Orange Money": true, "Carte bancaire": true },
  alertes: {
    "Nouvelle demande de vendeuse": true,
    "Litige ou retour ouvert": true,
    "Question signalée (contact direct)": true,
    "Résumé quotidien des ventes": false,
  },
  zones: [
    { id: "dakar-centre", nom: "Dakar Centre", tarif: "2 500 F", delai: "24 h" },
    { id: "dakar-banlieue", nom: "Dakar Banlieue", tarif: "1 500 F", delai: "24 à 48 h" },
    { id: "hors-dakar", nom: "Hors Dakar", tarif: "dès 3 000 F", delai: "2 à 4 jours" },
  ],
  categories: ["Soins & beauté", "Mode & vêtements", "Bijoux & accessoires", "Voiles", "Chaussures", "Sacs"],
  equipe: [
    { id: "awa-sarr", nom: "Awa Sarr", role: "admin", feminin: true, ton: "rose", retire: false },
    { id: "moussa-diop", nom: "Moussa Diop", role: "moderation", feminin: false, ton: "ambre", retire: false },
    { id: "binta-faye", nom: "Binta Faye", role: "support", feminin: true, ton: "vert", retire: false },
  ],
};

export const ROLES_EQUIPE = [
  { id: "moderation", puce: "Modératrice", masculin: "Modérateur", droits: "produits, questions et avis" },
  { id: "support", puce: "Support", masculin: "Support", droits: "tickets et retours" },
  { id: "admin", puce: "Administratrice", masculin: "Administrateur", droits: "tous les accès" },
];

/* ---------- Notifications ---------- */

/** `ton` : couleur de la pastille ; `nonLue` : point de nouveauté au départ. */
export const NOTIFICATIONS_PAGE = [
  { id: "n-dossier", groupe: "Aujourd'hui", ton: "rose", icone: "notif-boutique", titre: "Nouvelle demande d'ouverture de boutique", detail: "Teranga Bijoux · Fatou Sow attend la validation de son dossier", quand: "Il y a 12 min", nonLue: true, chemin: "/admin/vendeuses/teranga-bijoux" },
  { id: "n-produits", groupe: "Aujourd'hui", ton: "ambre", icone: "notif-etiquette", titre: "7 produits à modérer", detail: "Dont 3 nouveaux produits de Beauty Shop", quand: "Il y a 40 min", nonLue: true, chemin: "/admin/produits" },
  { id: "n-retour", groupe: "Aujourd'hui", ton: "rose", icone: "notif-retour", titre: "Nouvelle demande de retour", detail: "Commande SL-24790 · Penda Kane · produit endommagé", quand: "Il y a 2 h", nonLue: true, chemin: "/admin/retours" },
  { id: "n-suspendue", groupe: "Aujourd'hui", ton: "rose", icone: "notif-alerte", titre: "Boutique suspendue automatiquement", detail: "La Belle Peau · 3 commandes non expédiées depuis plus de 5 jours", quand: "Il y a 5 h", chemin: "/admin/boutiques/la-belle-peau" },
  { id: "n-ticket", groupe: "Aujourd'hui", ton: "ambre", icone: "notif-aide", titre: "Nouveau ticket support", detail: "Mariama Ba : « Ma commande n'est pas encore arrivée »", quand: "Il y a 6 h", chemin: "/admin/support" },
  { id: "n-versements", groupe: "Cette semaine", ton: "vert", icone: "notif-portefeuille", titre: "Versements prêts à lancer", detail: "6 vendeuses à payer · 412 500 F", quand: "Hier", chemin: "/admin/paiements" },
  { id: "n-avis", groupe: "Cette semaine", ton: "ambre", icone: "notif-question", titre: "5 questions et avis à relire", detail: "Modération avant publication sur les fiches produits", quand: "Mardi", chemin: "/admin/questions" },
  { id: "n-livree", groupe: "Cette semaine", ton: "vert", icone: "notif-colis", titre: "Commande livrée", detail: "SL-24817 · Penda Kane · Beauty Shop", quand: "Lundi", chemin: "/admin/commandes/SL-24817" },
  { id: "n-rapport", groupe: "Cette semaine", ton: "vert", icone: "notif-statistiques", titre: "Rapport hebdomadaire disponible", detail: "1 210 000 F de ventes sur les 7 derniers jours", quand: "Lundi", chemin: "/admin" },
];

/* ---------- Fiche boutique ---------- */

/** Éléments propres aux deux boutiques de la maquette ; les autres boutiques reçoivent des valeurs de démonstration. */
const FICHES_MAQUETTE = {
  "beauty-shop": {
    ville: "Dakar Plateau", responsableDepuis: "février 2026", telephone: "+221 77 ••• •• 21", inscrite: "février 2026",
    kpis: { ventes: 684000, evoVentes: "+18 %", commandes: 52, evoCommandes: "+9", produits: 24, note: "4,8 / 5" },
    commandes: [
      { numero: "SL-24817", cliente: "Penda Kane", montant: 18500, date: "8 déc.", statut: "livree" },
      { numero: "SL-24822", cliente: "Mame Diarra Sy", montant: 12000, date: "9 déc.", statut: "encours" },
      { numero: "SL-24830", cliente: "Astou Ndiaye", montant: 27500, date: "9 déc.", statut: "nouvelle" },
    ],
    plusVendus: [
      { nom: "Crème hydratante CeraVe 340 g", prix: 9500, ventes: 38, photo: "admin-produit-cerave" },
      { nom: "Lip sérum nourrissant", prix: 6000, ventes: 27, photo: "admin-produit-lipserum" },
      { nom: "Coffret soin visage", prix: 18500, ventes: 14, photo: "admin-produit-coffret" },
    ],
    commission: 10, versement: "96 300 F · 15 déc.", retours: 1,
    commandesConcernees: [
      { numero: "SL-24822", cliente: "Mame Diarra Sy", montant: 12000, payee: "9 déc." },
      { numero: "SL-24830", cliente: "Astou Ndiaye", montant: 27500, payee: "9 déc." },
    ],
    historique: [{ icone: "succes", ton: "vert", titre: "Boutique validée", detail: "12 févr. 2026 · par Awa Sarr" }],
    totalCommandes: 52, note: "4,8 / 5",
  },
  "la-belle-peau": {
    categorie: "Cosmétiques", ville: "Pikine", responsableDepuis: "mars 2026", telephone: "+221 77 ••• •• 48", inscrite: "14 mars 2026",
    kpis: { ventes: 212000, evoVentes: "-4 %", commandes: 64, evoCommandes: "+0", produits: 18, note: "4,1 / 5" },
    commandes: [
      { numero: "SL-24702", cliente: "Awa Diop", montant: 14500, date: "25 nov.", statut: "nouvelle" },
      { numero: "SL-24731", cliente: "Fatou Ba", montant: 9000, date: "26 nov.", statut: "nouvelle" },
      { numero: "SL-24745", cliente: "Coumba Sy", montant: 22000, date: "27 nov.", statut: "nouvelle" },
    ],
    commission: 10, versement: "Suspendu", retours: 0,
    depuisLong: "2 décembre 2026",
    motifLong: "3 commandes non expédiées depuis plus de 5 jours",
    commandesConcernees: [
      { numero: "SL-24702", cliente: "Awa Diop", montant: 14500, payee: "25 nov." },
      { numero: "SL-24731", cliente: "Fatou Ba", montant: 9000, payee: "26 nov." },
      { numero: "SL-24745", cliente: "Coumba Sy", montant: 22000, payee: "27 nov." },
    ],
    historique: [
      { icone: "alerte", ton: "rose", titre: "Suspension automatique", detail: "2 déc. 2026 · 09:00 · 3 commandes non expédiées après 5 jours" },
      { icone: "sms", ton: "ambre", titre: "Rappel envoyé par SMS", detail: "30 nov. 2026 · sans réponse de la vendeuse" },
      { icone: "horloge", ton: "ambre", titre: "Avertissement · commande en retard", detail: "27 nov. 2026 · SL-24702" },
      { icone: "succes", ton: "vert", titre: "Boutique validée", detail: "14 mars 2026 · par Awa Sarr" },
    ],
    totalCommandes: 64, note: "4,1 / 5",
  },
};

const CLIENTES = ["Fatou Ba", "Awa Diop", "Coumba Sy"];
const formatNombre = (n) => String(n).replace(/\B(?=(\d{3})+$)/g, "\u00a0");

/**
 * Fiche d'une boutique, active ou suspendue. Les deux dispositions (active, suspendue) sont toujours renseignées :
 * suspendre ou réactiver depuis la fiche bascule de l'une à l'autre.
 */
export function ficheBoutique(id) {
  const active = BOUTIQUES_ACTIVES.find((boutique) => boutique.id === id);
  const suspendue = BOUTIQUES_SUSPENDUES.find((boutique) => boutique.id === id);
  const base = active ?? suspendue;
  if (!base) return null;
  const maquette = FICHES_MAQUETTE[id] ?? {};
  const ventes = base.ventes ?? maquette.kpis?.ventes ?? 186000;
  const populaires = PRODUITS_PUBLIES.filter((produit) => produit.boutique === base.nom);
  const commandes = CLIENTES.map((cliente, rang) => ({
    numero: `SL-${24790 + rang * 9}`, cliente, montant: 9000 + rang * 6500, date: `${7 + rang} déc.`, statut: ["livree", "encours", "nouvelle"][rang],
  }));
  return {
    id, nom: base.nom, logo: base.logo, responsable: base.responsable, photoResponsable: base.photoResponsable,
    etatInitial: suspendue ? "suspendue" : "active",
    categorie: base.categorie ?? "Boutique", ville: base.zone, responsableDepuis: "2026", telephone: base.telephone ?? "+221 77 ••• •• 00",
    inscrite: "2026",
    kpis: { ventes, evoVentes: "+6 %", commandes: Math.max(1, Math.round(ventes / 13000)), evoCommandes: "+3", produits: base.produits ?? 12, note: "4,5 / 5" },
    commandes,
    plusVendus: (populaires.length ? populaires : PRODUITS_PUBLIES.slice(0, 3)).slice(0, 3)
      .map(({ nom, prix, ventes: nb, photo }) => ({ nom, prix, ventes: nb, photo })),
    commission: 10, versement: `${formatNombre(Math.round(ventes * 0.09))} F · 15 déc.`, retours: 0,
    depuisLong: suspendue ? suspendue.depuis : "2 décembre 2026",
    motifLong: suspendue?.motif ?? "Suspension décidée par l'équipe",
    commandesConcernees: commandes.slice(1).map(({ numero, cliente, montant, date }) => ({ numero, cliente, montant, payee: date })),
    historique: [
      { icone: "alerte", ton: "rose", titre: "Suspension", detail: `${suspendue?.depuis ?? "2 déc."} 2026 · ${suspendue?.motif ?? "décidée par l'équipe"}` },
      { icone: "succes", ton: "vert", titre: "Boutique validée", detail: "2026 · par Awa Sarr" },
    ],
    totalCommandes: Math.max(1, Math.round(ventes / 13000)), note: "4,5 / 5",
    message: suspendue?.message ?? "",
    ...maquette,
  };
}

/** Motifs proposés pour suspendre une boutique. */
export const MOTIFS_SUSPENSION = ["Commandes non expédiées", "Photos trompeuses", "Avis signalés", "Autre"];
