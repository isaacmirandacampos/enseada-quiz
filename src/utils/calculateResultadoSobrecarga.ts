import type { ResultadoSobrecargaNome } from "../types-sobrecarga";
import { resultadosSobrecarga } from "../resultados-sobrecarga";

export function calculateResultadoSobrecarga(totalPoints: number): ResultadoSobrecargaNome {
  // Verifica em qual faixa de pontuação o total se encaixa
  if (totalPoints >= resultadosSobrecarga.zen.minPoints && totalPoints <= resultadosSobrecarga.zen.maxPoints) {
    return "zen";
  }

  if (totalPoints >= resultadosSobrecarga.correria.minPoints && totalPoints <= resultadosSobrecarga.correria.maxPoints) {
    return "correria";
  }

  if (totalPoints >= resultadosSobrecarga.caos.minPoints && totalPoints <= resultadosSobrecarga.caos.maxPoints) {
    return "caos";
  }

  // Fallback - se estiver fora das faixas, retorna o mais próximo
  if (totalPoints < resultadosSobrecarga.zen.minPoints) {
    return "zen";
  }

  return "caos";
}
