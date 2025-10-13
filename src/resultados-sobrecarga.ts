import type { ResultadoSobrecarga } from "./types-sobrecarga";
import zen from "./assets/sobrecarga/zen.svg";
import caos from "./assets/sobrecarga/caos.svg";
import correria from "./assets/sobrecarga/correria.svg";

export const resultadosSobrecarga: Record<string, ResultadoSobrecarga> = {
  zen: {
    nome: "zen",
    titulo: "Assessor Zen",
    image: zen,
    minPoints: 30,
    maxPoints: 50,
  },
  correria: {
    nome: "correria",
    titulo: "Campeão da Correria",
    image: correria,
    minPoints: 51,
    maxPoints: 80,
  },
  caos: {
    nome: "caos",
    titulo: "Sobrevivente do Caos",
    image: caos,
    minPoints: 81,
    maxPoints: 102,
  },
};
