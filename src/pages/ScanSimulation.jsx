import { useEffect, useEffectEvent } from "react";
import { Navigate, useParams } from "react-router";
import { useCompte } from "../CompteContext.jsx";
import CodeQr from "../components/CodeQr.jsx";
import EnteteRetour from "../components/EnteteRetour.jsx";
import { ecrireQr } from "../data/remise.js";
import Introuvable from "./Introuvable.jsx";

const DUREE = 1800; // ms, comme le prototype Figma

/** Simulation du scan par le livreur (en attendant la version 2) : au bout de 1,8 s, la commande est livrée. */
export default function ScanSimulation() {
  const { numero } = useParams();
  const { commandes, confirmerRemise } = useCompte();
  const commande = commandes.find((c) => c.numero === numero);
  const enAttente = commande && !commande.recueLe;
  // Hors des dépendances : la minuterie ne repart pas à zéro si le contexte change pendant le scan.
  const scanner = useEffectEvent(() => confirmerRemise(numero, commande.codeRemise, "qr"));

  useEffect(() => {
    if (!enAttente) return undefined;
    const minuterie = setTimeout(scanner, DUREE);
    return () => clearTimeout(minuterie);
  }, [enAttente]);

  if (!commande) return <Introuvable texte="Cette commande n'existe pas ou appartient à un autre compte." />;
  if (commande.recueLe) return <Navigate to={`/commandes/${numero}/livree`} replace />;

  return (
    <>
      <EnteteRetour titre="Scan du code" balise="p" repli={`/commandes/${numero}/code`} panier={false} />
      <div className="remise remise--scan" role="status">
        <h1>Scan en cours…</h1>
        <p className="remise__texte">Le livreur scanne votre QR code de remise.</p>
        <div className="simulation">
          <CodeQr texte={ecrireQr(commande)} titre={`Code QR de la commande ${numero}`} />
          <span className="simulation__ligne" aria-hidden="true" />
        </div>
        <p className="remise__note">Simulation · le scan par le livreur sera disponible dans la version 2</p>      </div>
    </>
  );
}
