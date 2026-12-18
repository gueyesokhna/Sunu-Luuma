/** 15000 → « 15 000 », avec des espaces insécables. */
export const formaterNombre = (nombre) => String(nombre).replace(/\B(?=(\d{3})+$)/g, "\u00a0");

/** 15000 → « 15 000 FCFA » */
export const formaterPrix = (prix) => `${formaterNombre(prix)}\u00a0FCFA`;

/** 15000 → « 15 000 F », là où la place manque. */
export const formaterPrixCourt = (prix) => `${formaterNombre(prix)}\u00a0F`;
