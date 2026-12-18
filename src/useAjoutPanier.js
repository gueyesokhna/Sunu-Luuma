import { useEffect, useState } from "react";
import { useAchats } from "./AchatsContext.jsx";

// Fait voler une vignette du produit, du bouton jusqu'à l'icône panier visible.
function envolerVignette(bouton, image) {
  const cible = [...document.querySelectorAll(".lien-panier")].find((lien) => lien.offsetParent);
  if (!cible || matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  const centre = (element) => {
    const { left, top, width, height } = element.getBoundingClientRect();
    return { x: left + width / 2 - 16, y: top + height / 2 - 16 };
  };
  const depart = centre(bouton);
  const arrivee = centre(cible);

  const vignette = document.createElement("img");
  vignette.className = "vignette";
  vignette.src = image;
  vignette.alt = "";
  vignette.style.left = `${depart.x}px`;
  vignette.style.top = `${depart.y}px`;
  document.body.append(vignette);
  vignette.animate(
    [
      { transform: "none", opacity: 1 },
      { transform: `translate(${arrivee.x - depart.x}px, ${arrivee.y - depart.y}px) scale(.3)`, opacity: 0.4 },
    ],
    { duration: 600, easing: "ease-out" },
  ).onfinish = () => vignette.remove();
}

/** Bouton « Ajouter » d'un produit : confirmation pendant 1,5 s, blocage quand tout le stock est pris. */
export function useAjoutPanier(produit) {
  const { articles, ajouterAuPanier } = useAchats();
  const [ajouts, setAjouts] = useState(0);
  const quantite = articles.find((article) => article.produit.id === produit.id)?.quantite ?? 0;

  useEffect(() => {
    if (!ajouts) return;
    const minuterie = setTimeout(() => setAjouts(0), 1500);
    return () => clearTimeout(minuterie);
  }, [ajouts]);

  return {
    ajoute: ajouts > 0,
    epuise: quantite >= produit.stock,
    ajouter: (evenement) => {
      ajouterAuPanier(produit);
      setAjouts((n) => n + 1);
      envolerVignette(evenement.currentTarget, produit.image);
    },
  };
}
