/** Numéro unique du support : appel direct ou message WhatsApp. */
export const TELEPHONE_SUPPORT = { affiche: "76\u00a0251\u00a016\u00a072", lien: "+221762511672", whatsapp: "https://wa.me/221762511672" };
export const messageWhatsApp = (message) => `${TELEPHONE_SUPPORT.whatsapp}?text=${encodeURIComponent(message)}`;
export const HORAIRES_SUPPORT = "7 j/7, de 8 h à 21 h";

// Les réponses 2 à 5 ne figurent pas dans la maquette : elles reprennent les règles affichées ailleurs sur le site.
export const QUESTIONS = [
  {
    question: "Comment suivre ma commande ?",
    reponse: "Ouvrez Mon compte puis Mes commandes et touchez « Suivre ». Vous voyez chaque étape : confirmée, préparée, en livraison, livrée.",
  },
  {
    question: "Quand le vendeur est-elle payée ?",
    reponse: "Après la réception de votre colis. Jusque-là, Sunu Luuma garde votre paiement en sécurité.",
  },
  {
    question: "Comment retourner un produit ?",
    reponse: "Vous avez 7 jours après la réception. Ouvrez la commande dans Mes commandes et touchez « Contacter le support » : si le produit n'est pas conforme, il est échangé ou remboursé.",
  },
  {
    question: "Quels moyens de paiement acceptez-vous ?",
    reponse: "Wave, Orange Money et la carte bancaire (Visa ou Mastercard).",
  },
  {
    question: "Puis-je contacter directement le vendeur ?",
    reponse: "Non, les échanges passent par Sunu Luuma pour protéger vos achats. Posez votre question sur la page du produit, ou contactez le support pour une commande.",
  },
];
