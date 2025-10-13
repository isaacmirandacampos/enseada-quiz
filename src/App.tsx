import { useState } from "react";
import "./App.css";
import { arquetipos } from "./arquetipos";
import HomeScreen from "./components/HomeScreen";
import QuestionScreen from "./components/QuestionScreen";
import ResultScreen from "./components/ResultScreen";
import type { Alternativa, Scores, ArquetipoNome } from "./types";
import {
  calculateWinningArchetype,
  initializeScores,
} from "./utils/calculateArchetype";

type Screen = "home" | "quiz" | "result";

function App() {
  const [screen, setScreen] = useState<Screen>("home");
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [scores, setScores] = useState<Scores>(initializeScores());
  const [winningArchetype, setWinningArchetype] =
    useState<ArquetipoNome>("sabio");

  const startQuiz = () => {
    setScreen("quiz");
    setCurrentQuestionIndex(0);
    setScores(initializeScores());
  };

  const handleAnswer = (alternative: Alternativa) => {
    // Atualiza os scores adicionando os pesos da alternativa escolhida
    const newScores = { ...scores };

    (Object.keys(newScores) as ArquetipoNome[]).forEach((key) => {
      const value = alternative[key];
      if (value !== null) {
        newScores[key] += value;
      }
    });

    setScores(newScores);

    // Verifica se é a última questão
    if (currentQuestionIndex < arquetipos.length - 1) {
      setCurrentQuestionIndex(currentQuestionIndex + 1);
    } else {
      // Calcula o arquétipo vencedor e vai para a tela de resultado
      const winner = calculateWinningArchetype(newScores);
      setWinningArchetype(winner);
      setScreen("result");
    }
  };

  const restartQuiz = () => {
    setScreen("home");
    setCurrentQuestionIndex(0);
    setScores(initializeScores());
  };

  return (
    <div className="min-h-screen w-full overflow-hidden portrait:h-screen portrait:overflow-hidden landscape:flex landscape:items-center landscape:justify-center landscape:p-0">
      {screen === "home" && <HomeScreen onStart={startQuiz} />}

      {screen === "quiz" && (
        <QuestionScreen
          question={arquetipos[currentQuestionIndex]}
          questionNumber={currentQuestionIndex + 1}
          totalQuestions={arquetipos.length}
          onAnswer={handleAnswer}
        />
      )}

      {screen === "result" && (
        <ResultScreen arquetipo={winningArchetype} onRestart={restartQuiz} />
      )}
    </div>
  );
}

export default App;
