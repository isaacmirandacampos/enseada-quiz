export type ArquetipoNome =
  | "sabio"
  | "explorador"
  | "rebelde"
  | "mago"
  | "heroi"
  | "amante"
  | "bobo_da_corte"
  | "homem_comum"
  | "cuidador"
  | "governante"
  | "criador"
  | "inocente";

export interface Alternativa {
  answer: string;
  sabio: number | null;
  explorador: number | null;
  rebelde: number | null;
  mago: number | null;
  heroi: number | null;
  amante: number | null;
  bobo_da_corte: number | null;
  homem_comum: number | null;
  cuidador: number | null;
  governante: number | null;
  criador: number | null;
  inocente: number | null;
}

export interface Questao {
  quest: string;
  alternatives: Alternativa[];
}

export interface Scores {
  sabio: number;
  explorador: number;
  rebelde: number;
  mago: number;
  heroi: number;
  amante: number;
  bobo_da_corte: number;
  homem_comum: number;
  cuidador: number;
  governante: number;
  criador: number;
  inocente: number;
}

export interface ArquetipoInfo {
  nome: ArquetipoNome;
  titulo: string;
  descricao: string;
}
