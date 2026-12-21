import { useEffect, useState } from "react";

/** useState conservé dans le navigateur entre deux visites. */
export function useStockage(cle, defaut) {
  const [valeur, setValeur] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem(cle)) ?? defaut;
    } catch {
      return defaut;
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(cle, JSON.stringify(valeur));
    } catch {
      // Stockage indisponible (navigation privée) : le site reste utilisable.
    }
  }, [cle, valeur]);

  // Modifié dans un autre onglet (ex. le livreur valide la remise) : on suit.
  useEffect(() => {
    const suivre = ({ key, newValue }) => {
      if (key === cle && newValue !== null) setValeur(JSON.parse(newValue));
    };
    window.addEventListener("storage", suivre);
    return () => window.removeEventListener("storage", suivre);
  }, [cle]);

  return [valeur, setValeur];
}
