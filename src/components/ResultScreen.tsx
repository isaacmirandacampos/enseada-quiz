import { type ArquetipoNome } from "../types";
import {
  sabio,
  amante,
  bobo_da_corte,
  criador,
  cuidador,
  explorador,
  fora_da_lei,
  governante,
  heroi,
  homem_comum,
  inocente,
  mago,
} from "../assets/arquetipos";
import RestartIcon from "../assets/restart";

interface ResultScreenProps {
  arquetipo: ArquetipoNome;
  onRestart: () => void;
}

const arquetiposInfo: Record<
  ArquetipoNome,
  { titulo: string; image: string; descricao: string }
> = {
  sabio: {
    titulo: "O Sábio",
    image: sabio,
    descricao:
      "Busca a verdade e o conhecimento. Valoriza a sabedoria, análise e compreensão profunda do mundo.",
  },
  explorador: {
    titulo: "O Explorador",
    image: explorador,
    descricao:
      "Busca liberdade e descoberta. Aventureiro por natureza, valoriza experiências autênticas e novos horizontes.",
  },
  rebelde: {
    titulo: "O Rebelde",
    image: fora_da_lei,
    descricao:
      "Desafia o status quo. Valoriza a liberdade de ser autêntico e revolucionar o que não funciona.",
  },
  mago: {
    titulo: "O Mago",
    image: mago,
    descricao:
      "Transforma a realidade. Tem poder de transformar situações e fazer acontecer o que parece impossível.",
  },
  heroi: {
    titulo: "O Herói",
    image: heroi,
    descricao:
      "Supera desafios com coragem. Valoriza a força, determinação e fazer a diferença no mundo.",
  },
  amante: {
    titulo: "O Amante",
    image: amante,
    descricao:
      "Busca conexão e paixão. Valoriza relacionamentos profundos, beleza e experiências sensoriais.",
  },
  bobo_da_corte: {
    titulo: "O Bobo da Corte",
    image: bobo_da_corte,
    descricao:
      "Vive o momento com alegria. Valoriza diversão, espontaneidade e não levar a vida tão a sério.",
  },
  homem_comum: {
    titulo: "O Homem Comum",
    image: homem_comum,
    descricao:
      "Busca pertencimento. Valoriza conexões autênticas, igualdade e fazer parte de algo maior.",
  },
  cuidador: {
    titulo: "O Cuidador",
    image: cuidador,
    descricao:
      "Protege e nutre os outros. Valoriza compaixão, generosidade e cuidar do bem-estar alheio.",
  },
  governante: {
    titulo: "O Governante",
    image: governante,
    descricao:
      "Cria ordem e estabilidade. Valoriza liderança, controle e criar ambientes prósperos.",
  },
  criador: {
    titulo: "O Criador",
    image: criador,
    descricao:
      "Expressa visão através da criação. Valoriza inovação, imaginação e dar vida a novas ideias.",
  },
  inocente: {
    titulo: "O Inocente",
    image: inocente,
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
    <div className="h-dvh flex justify-center overflow-hidden">
      <div className="relative w-fit  v-screen">
        <img
          src={info.image}
          alt={info.titulo}
          className="h-full w-full object-cover md:object-contain"
        />
        <button
          className="bg-white/20 absolute top-4 right-4 backdrop-blur-sm rounded-full p-4 hover:bg-white/30 transition-all"
          onClick={onRestart}
          title="Reiniciar Quiz"
        >
          <RestartIcon className="portrait:w-14 portrait:h-14 landscape:w-10 landscape:h-10 xl:w-14 xl:h-14 text-white" />
        </button>
      </div>
    </div>
  );
}
