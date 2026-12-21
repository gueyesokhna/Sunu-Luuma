// Comptes de DÉMONSTRATION, gardés dans ce navigateur. À remplacer par des appels au serveur :
// seul un serveur peut vraiment vérifier une identité. Le mot de passe n'est jamais enregistré,
// on ne garde que son empreinte.
// `espace` sépare les acheteurs ("comptes") des vendeurs ("vendeurs"). Le téléphone sert d'identifiant.

const lire = (espace) => JSON.parse(localStorage.getItem(espace) ?? "{}");
const ecrire = (espace, comptes) => localStorage.setItem(espace, JSON.stringify(comptes));

async function calculerEmpreinte(motDePasse, sel) {
  const octets = (texte) => new TextEncoder().encode(texte);
  const cle = await crypto.subtle.importKey("raw", octets(motDePasse), "PBKDF2", false, ["deriveBits"]);
  const bits = await crypto.subtle.deriveBits(
    { name: "PBKDF2", hash: "SHA-256", salt: octets(sel), iterations: 100_000 }, cle, 256,
  );
  return [...new Uint8Array(bits)].map((octet) => octet.toString(16).padStart(2, "0")).join("");
}

async function proteger(motDePasse) {
  const sel = crypto.getRandomValues(new Uint32Array(4)).join("-");
  return { sel, empreinte: await calculerEmpreinte(motDePasse, sel), motDePasseLe: Date.now() };
}

/** « +221 77 123 45 67 » → « 77 123 45 67 », ou null si ce n'est pas un mobile sénégalais. */
export function normaliserTelephone(saisie) {
  const chiffres = saisie.replace(/\D/g, "").replace(/^(00)?221(?=\d{9}$)/, "");
  if (!/^7[05678]\d{7}$/.test(chiffres)) return null;
  return chiffres.replace(/(\d{2})(\d{3})(\d{2})(\d{2})/, "$1 $2 $3 $4");
}

export const listerComptes = (espace) =>
  Object.entries(lire(espace)).map(([telephone, compte]) => ({ telephone, ...compte }));

/** Lève une erreur à afficher si le numéro est déjà pris. */
export function verifierNumeroLibre(espace, telephone) {
  if (lire(espace)[telephone]) throw new Error("Un compte existe déjà avec ce numéro. Connectez-vous.");
}

/** Crée un compte et le renvoie, ou lève une erreur à afficher. */
export async function creerCompte(espace, { telephone, motDePasse, ...infos }) {
  verifierNumeroLibre(espace, telephone);
  const secret = await proteger(motDePasse);
  ecrire(espace, { ...lire(espace), [telephone]: { ...infos, ...secret } });
  return { ...infos, telephone, motDePasseLe: secret.motDePasseLe };
}

/** Vérifie les identifiants et renvoie le compte, ou lève une erreur à afficher. */
export async function verifierCompte(espace, { telephone, motDePasse }) {
  const compte = lire(espace)[telephone];
  const valide = compte && (await calculerEmpreinte(motDePasse, compte.sel)) === compte.empreinte;
  if (!valide) throw new Error("Numéro de téléphone ou mot de passe incorrect.");
  const { sel: _, empreinte: __, ...infos } = compte;
  return { ...infos, telephone };
}

export function modifierCompte(espace, telephone, changements) {
  const comptes = lire(espace);
  if (comptes[telephone]) ecrire(espace, { ...comptes, [telephone]: { ...comptes[telephone], ...changements } });
}

/** Lève une erreur à afficher si le nouveau mot de passe ne convient pas. Les vendeurs doivent y mettre un chiffre. */
export function verifierNouveauMotDePasse(espace, { nouveau, confirmation }) {
  if (nouveau.length < 8) throw new Error("Le mot de passe doit avoir au moins 8 caractères.");
  if (espace === "vendeurs" && !/\d/.test(nouveau)) throw new Error("Ajoutez au moins un chiffre au nouveau mot de passe.");
  if (nouveau !== confirmation) throw new Error("Les deux nouveaux mots de passe sont différents.");
}

/** Lève une erreur à afficher si aucun compte n'utilise ce numéro. */
export function verifierNumeroConnu(espace, telephone) {
  if (!lire(espace)[telephone]) throw new Error("Aucun compte n'utilise ce numéro. Vérifiez-le ou créez un compte.");
}

/** Mot de passe oublié, après vérification du code SMS : remplace le mot de passe et renvoie le compte. */
export async function reinitialiserMotDePasse(espace, { telephone, nouveau }) {
  verifierNumeroConnu(espace, telephone);
  modifierCompte(espace, telephone, await proteger(nouveau));
  return verifierCompte(espace, { telephone, motDePasse: nouveau });
}

/** Remplace le mot de passe après avoir vérifié l'ancien et renvoie la date du changement, ou lève une erreur à afficher. */
export async function changerMotDePasse(espace, telephone, { actuel, nouveau }) {
  try {
    await verifierCompte(espace, { telephone, motDePasse: actuel });
  } catch {
    throw new Error("Le mot de passe actuel est incorrect.");
  }
  const secret = await proteger(nouveau);
  modifierCompte(espace, telephone, secret);
  return secret.motDePasseLe;
}
