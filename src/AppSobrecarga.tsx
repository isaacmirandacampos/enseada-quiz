import { useState } from "react";
import "./App.css";
import { questoesSobrecarga } from "./questoes-sobrecarga";
import HomeScreenSobrecarga from "./components/sobrecarga/HomeScreenSobrecarga";
import QuestionScreenSobrecarga from "./components/sobrecarga/QuestionScreenSobrecarga";
import ResultScreenSobrecarga from "./components/sobrecarga/ResultScreenSobrecarga";
import type {
  AlternativaSobrecarga,
  ResultadoSobrecargaNome,
} from "./types-sobrecarga";
import { calculateResultadoSobrecarga } from "./utils/calculateResultadoSobrecarga";

type Screen = "home" | "quiz" | "result";

function AppSobrecarga() {
  const [screen, setScreen] = useState<Screen>("home");
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [totalPoints, setTotalPoints] = useState(0);
  const [resultado, setResultado] = useState<ResultadoSobrecargaNome>("zen");

  const startQuiz = () => {
    setScreen("quiz");
    setCurrentQuestionIndex(0);
    setTotalPoints(0);
  };

  const handleAnswer = (alternative: AlternativaSobrecarga) => {
    // Adiciona os pontos da alternativa escolhida
    const newTotalPoints = totalPoints + alternative.points;
    setTotalPoints(newTotalPoints);

    // Verifica se é a última questão
    if (currentQuestionIndex < questoesSobrecarga.length - 1) {
      setCurrentQuestionIndex(currentQuestionIndex + 1);
    } else {
      // Calcula o resultado e vai para a tela de resultado
      const resultadoFinal = calculateResultadoSobrecarga(newTotalPoints);
      setResultado(resultadoFinal);
      setScreen("result");
    }
  };

  const restartQuiz = () => {
    setScreen("home");
    setCurrentQuestionIndex(0);
    setTotalPoints(0);
  };

  return (
    <div className="h-dvh w-dvw overflow-hidden">
      {screen === "home" && <HomeScreenSobrecarga onStart={startQuiz} />}

      {screen === "quiz" && (
        <QuestionScreenSobrecarga
          question={questoesSobrecarga[currentQuestionIndex]}
          questionNumber={currentQuestionIndex + 1}
          totalQuestions={questoesSobrecarga.length}
          onAnswer={handleAnswer}
        />
      )}

      {screen === "result" && (
        <ResultScreenSobrecarga
          resultado={resultado}
          totalPoints={totalPoints}
          onRestart={restartQuiz}
        />
      )}
    </div>
  );
}

export default AppSobrecarga;
