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

/** « +221 77 123 45 67 » → « 77 123 45 67 », ou null si ce n'est pas un mobile sénégalais. */
export function normaliserTelephone(saisie) {
  const chiffres = saisie.replace(/\D/g, "").replace(/^(00)?221(?=\d{9}$)/, "");
  if (!/^7[05678]\d{7}$/.test(chiffres)) return null;
  return chiffres.replace(/(\d{2})(\d{3})(\d{2})(\d{2})/, "$1 $2 $3 $4");
}

export const listerComptes = (espace) => Object.values(lire(espace));

/** Lève une erreur à afficher si le numéro est déjà pris. */
export function verifierNumeroLibre(espace, telephone) {
  if (lire(espace)[telephone]) throw new Error("Un compte existe déjà avec ce numéro. Connectez-vous.");
}

/** Crée un compte et le renvoie, ou lève une erreur à afficher. */
export async function creerCompte(espace, { telephone, motDePasse, ...infos }) {
  verifierNumeroLibre(espace, telephone);
  const sel = crypto.getRandomValues(new Uint32Array(4)).join("-");
  const empreinte = await calculerEmpreinte(motDePasse, sel);
  ecrire(espace, { ...lire(espace), [telephone]: { ...infos, sel, empreinte } });
  return { ...infos, telephone };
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
