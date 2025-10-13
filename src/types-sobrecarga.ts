// Tipos específicos para o Quiz de Sobrecarga

export type ResultadoSobrecargaNome = "zen" | "correria" | "caos";

export interface AlternativaSobrecarga {
  answer: string;
  points: number;
}

export interface QuestaoSobrecarga {
  id: number;
  quest: string;
  alternatives: AlternativaSobrecarga[];
}

export interface ResultadoSobrecarga {
  nome: ResultadoSobrecargaNome;
  titulo: string;
  image: string;
  minPoints: number;
  maxPoints: number;
}
