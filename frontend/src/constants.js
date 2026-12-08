export const STARI = [
  { value: "noua", label: "Nouă" },
  { value: "recond", label: "Recondiționată" },
  { value: "second", label: "Second-hand" },
];

export const ETICHETE_STARE = {
  noua: "Nouă",
  recond: "Recondiționată",
  second: "Second-hand",
};

export const IMAGINI_CATEGORIE = {
  Motor: "/images/motor.jpg",
  Frâne: "/images/frane.png",
  Electrice: "/images/electrice.jpeg",
  Caroserie: "/images/caroserie.jpeg",
  Transmisie: "/images/transmisie.jpeg",
  Răcire: "/images/racire.jpg",
  Interior: "/images/interior.jpeg",
  Filtre: "/images/filtru.jpeg",
};

export const IMAGINE_IMPLICITA = "/images/default.jpg";

export function getImagineCategorie(categorieNume) {
  return IMAGINI_CATEGORIE[categorieNume] || IMAGINE_IMPLICITA;
}