import { type ResultadoSobrecargaNome } from "../../types-sobrecarga";
import { resultadosSobrecarga } from "../../resultados-sobrecarga";
import RestartIcon from "../../assets/restart";
import resultBackground from "../../assets/sobrecarga_result.svg";

interface ResultScreenSobrecargaProps {
  resultado: ResultadoSobrecargaNome;
  totalPoints: number;
  onRestart: () => void;
}

export default function ResultScreenSobrecarga({
  resultado,
  totalPoints,
  onRestart,
}: ResultScreenSobrecargaProps) {
  const info = resultadosSobrecarga[resultado];

  return (
    <div className="h-dvh flex justify-center">
      <div className="relative w-fit">
        <img
          src={resultBackground}
          alt={info.titulo}
          className="w-full h-full object-cover md:object-contain"
        />

        <div className="absolute top-[40%] w-full flex flex-col items-center justify-center p-8">
          <div className="text-center max-w-2xl">
            <div className="portrait:text-xl landscape:text-lg xl:text-2xl text-white mb-8">
              <span className="font-bold text-6xl text-white">
                {totalPoints}
              </span>
            </div>
            <span className="text-1xl sm:text-2xl font-bold">Resultado</span>
            <p className="text-4xl sm:text-6xl font-bold text-white mb-4">
              {info.titulo}
            </p>
            <img
              src={info.image}
              alt={info.titulo}
              className="w-1/3 sm:w-2/5 h-full object-contain mx-auto"
            />
          </div>
        </div>
        <button
          className="bg-white/20 absolute top-4 right-4 sm:top-8 sm:right-8 backdrop-blur-sm rounded-full p-4 hover:bg-white/30 transition-all"
          onClick={onRestart}
          title="Reiniciar Quiz"
        >
          <RestartIcon className="sm:w-10 sm:h-10 w-10 h-10 text-white" />
        </button>
      </div>
    </div>
  );
}
