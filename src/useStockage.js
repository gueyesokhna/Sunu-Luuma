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

  return [valeur, setValeur];
}
