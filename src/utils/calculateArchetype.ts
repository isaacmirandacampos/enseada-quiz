import type { Scores, ArquetipoNome } from "../types";

export function calculateWinningArchetype(scores: Scores): ArquetipoNome {
  const entries = Object.entries(scores) as [ArquetipoNome, number][];

  // Encontra o arquétipo com maior pontuação
  const winner = entries.reduce((max, current) => {
    return current[1] > max[1] ? current : max;
  });

  return winner[0];
}

export function initializeScores(): Scores {
  return {
    sabio: 0,
    explorador: 0,
    rebelde: 0,
    mago: 0,
    heroi: 0,
    amante: 0,
    bobo_da_corte: 0,
    homem_comum: 0,
    cuidador: 0,
    governante: 0,
    criador: 0,
    inocente: 0,
  };
}
