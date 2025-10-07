import type { Questao, Alternativa } from "../types";

interface QuestionScreenProps {
  question: Questao;
  questionNumber: number;
  totalQuestions: number;
  onAnswer: (alternative: Alternativa) => void;
}

export default function QuestionScreen({
  question,
  questionNumber,
  totalQuestions,
  onAnswer,
}: QuestionScreenProps) {
  return (
    <div className="question-screen">
      <div className="progress">
        <p>
          Questão {questionNumber} de {totalQuestions}
        </p>
        <div className="progress-bar">
          <div
            className="progress-fill"
            style={{ width: `${(questionNumber / totalQuestions) * 100}%` }}
          />
        </div>
      </div>

      <h2>{question.quest}</h2>

      <div className="alternatives">
        {question.alternatives.map((alternative, index) => (
          <button
            key={index}
            className="btn-alternative"
            onClick={() => onAnswer(alternative)}
          >
            {alternative.answer}
          </button>
        ))}
      </div>
    </div>
  );
}
