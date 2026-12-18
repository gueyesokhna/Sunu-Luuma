/**
 * Paiement SIMULÉ : aucun argent n'est débité. À remplacer par l'appel au prestataire de paiement.
 * Échoue si le téléphone est hors ligne, ou si `echec` est demandé pour tester l'écran d'échec
 * (ouvrir /commande/paiement?simuler=echec).
 */
export const payer = ({ echec }) =>
  new Promise((resoudre) => {
    setTimeout(() => resoudre(!echec && navigator.onLine), 2200);
  });
