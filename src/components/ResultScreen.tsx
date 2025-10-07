import { type ArquetipoNome } from "../types";

interface ResultScreenProps {
  arquetipo: ArquetipoNome;
  onRestart: () => void;
}

const arquetiposInfo: Record<
  ArquetipoNome,
  { titulo: string; descricao: string }
> = {
  sabio: {
    titulo: "O Sábio",
    descricao:
      "Busca a verdade e o conhecimento. Valoriza a sabedoria, análise e compreensão profunda do mundo.",
  },
  explorador: {
    titulo: "O Explorador",
    descricao:
      "Busca liberdade e descoberta. Aventureiro por natureza, valoriza experiências autênticas e novos horizontes.",
  },
  rebelde: {
    titulo: "O Rebelde",
    descricao:
      "Desafia o status quo. Valoriza a liberdade de ser autêntico e revolucionar o que não funciona.",
  },
  mago: {
    titulo: "O Mago",
    descricao:
      "Transforma a realidade. Tem poder de transformar situações e fazer acontecer o que parece impossível.",
  },
  heroi: {
    titulo: "O Herói",
    descricao:
      "Supera desafios com coragem. Valoriza a força, determinação e fazer a diferença no mundo.",
  },
  amante: {
    titulo: "O Amante",
    descricao:
      "Busca conexão e paixão. Valoriza relacionamentos profundos, beleza e experiências sensoriais.",
  },
  bobo_da_corte: {
    titulo: "O Bobo da Corte",
    descricao:
      "Vive o momento com alegria. Valoriza diversão, espontaneidade e não levar a vida tão a sério.",
  },
  homem_comum: {
    titulo: "O Homem Comum",
    descricao:
      "Busca pertencimento. Valoriza conexões autênticas, igualdade e fazer parte de algo maior.",
  },
  cuidador: {
    titulo: "O Cuidador",
    descricao:
      "Protege e nutre os outros. Valoriza compaixão, generosidade e cuidar do bem-estar alheio.",
  },
  governante: {
    titulo: "O Governante",
    descricao:
      "Cria ordem e estabilidade. Valoriza liderança, controle e criar ambientes prósperos.",
  },
  criador: {
    titulo: "O Criador",
    descricao:
      "Expressa visão através da criação. Valoriza inovação, imaginação e dar vida a novas ideias.",
  },
  inocente: {
    titulo: "O Inocente",
    descricao:
      "Busca felicidade e simplicidade. Valoriza otimismo, segurança e ver o lado bom da vida.",
  },
};

export default function ResultScreen({
  arquetipo,
  onRestart,
}: ResultScreenProps) {
  const info = arquetiposInfo[arquetipo];

  return (
    <div className="result-screen">
      <h1>Seu Arquétipo é:</h1>
      <h2 className="arquetipo-titulo">{info.titulo}</h2>
      <p className="arquetipo-descricao">{info.descricao}</p>
      <button className="btn-primary" onClick={onRestart}>
        Reiniciar Quiz
      </button>
    </div>
  );
}
