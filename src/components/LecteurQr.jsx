import { useEffect, useRef, useState } from "react";

const PAUSE = 150; // ms entre deux lectures
const COTE_MAX = 640; // px : suffisant pour lire le code, et rapide

const PROBLEMES = {
  NotAllowedError: "L'accès à l'appareil photo est bloqué. Autorisez-le dans les réglages du navigateur, puis réessayez.",
  NotFoundError: "Aucun appareil photo trouvé sur cet appareil.",
  NotReadableError: "L'appareil photo est déjà utilisé par une autre application.",
};

/** Viseur qui filme et appelle `onLecture(texte)` à chaque nouveau code QR lu. */
export default function LecteurQr({ onLecture }) {
  const video = useRef(null);
  const recevoir = useRef(onLecture);
  const [essai, setEssai] = useState(0);
  const [pret, setPret] = useState(false);
  const [probleme, setProbleme] = useState("");

  useEffect(() => {
    recevoir.current = onLecture;
  });

  useEffect(() => {
    let arrete = false;
    let flux;
    let minuteur;

    const couper = () => {
      clearTimeout(minuteur);
      flux?.getTracks().forEach((piste) => piste.stop());
    };

    const demarrer = async () => {
      // Les navigateurs n'ouvrent l'appareil photo que sur une page sécurisée.
      if (!navigator.mediaDevices) {
        setProbleme("Le scan ne marche que sur une page sécurisée (https).");
        return;
      }
      try {
        const { default: jsQR } = await import("jsqr");
        if (arrete) return;
        flux = await navigator.mediaDevices.getUserMedia({ video: { facingMode: "environment" } });
        if (arrete) return couper();
        const ecran = video.current;
        ecran.srcObject = flux;
        await ecran.play();
        if (arrete) return;
        setPret(true);

        const toile = document.createElement("canvas");
        const dessin = toile.getContext("2d", { willReadFrequently: true });
        let precedent = "";
        const lire = () => {
          const echelle = Math.min(1, COTE_MAX / Math.max(ecran.videoWidth, ecran.videoHeight));
          toile.width = Math.round(ecran.videoWidth * echelle);
          toile.height = Math.round(ecran.videoHeight * echelle);
          dessin.drawImage(ecran, 0, 0, toile.width, toile.height);
          const { data, width, height } = dessin.getImageData(0, 0, toile.width, toile.height);
          const texte = jsQR(data, width, height, { inversionAttempts: "dontInvert" })?.data;
          if (texte && texte !== precedent) {
            precedent = texte;
            recevoir.current(texte);
          }
          minuteur = setTimeout(lire, PAUSE);
        };
        lire();
      } catch (erreur) {
        if (arrete) return;
        couper();
        setPret(false);
        setProbleme(PROBLEMES[erreur.name] ?? "L'appareil photo n'a pas pu démarrer.");
      }
    };

    demarrer();
    return () => {
      arrete = true;
      couper();
    };
  }, [essai]);

  const reessayer = () => {
    setProbleme("");
    setEssai(essai + 1);
  };

  return (
    <div className="viseur">
      <video ref={video} muted playsInline hidden={!pret} />
      <p className="viseur__consigne">Cadrez le code QR du client</p>
      <div className="viseur__cadre">
        {pret && <span className="viseur__ligne" />}
        {!pret && !probleme && <p role="status">Ouverture de l'appareil photo…</p>}
        {probleme && (
          <div role="alert">
            <p>{probleme}</p>
            <button type="button" onClick={reessayer}>Réessayer</button>
          </div>
        )}
      </div>
    </div>
  );
}
