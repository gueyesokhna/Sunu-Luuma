// Remise du colis : le code QR contient le numéro de commande et le code à 4 chiffres.
const PREFIXE = "SUNULUUMA";

export const ecrireQr = ({ numero, codeRemise }) => [PREFIXE, numero, codeRemise].join(":");

/** Contenu d'un code QR Sunu Luuma, { numero, code }, ou null si c'est un autre code. */
export function lireQr(texte) {
  const [prefixe, numero, code] = texte.split(":");
  return prefixe === PREFIXE && code ? { numero, code } : null;
}

/** Comment la livraison a été confirmée (`commande.remise`). */
export const REMISES = {
  qr: { methode: "Code QR", confirmation: "Scan du code QR", suivi: "code QR scanné" },
  code: { methode: "Code à 4 chiffres", confirmation: "Code à 4 chiffres", suivi: "code de remise donné" },
};
