import type { Questao, Alternativa } from "../types";
import pogressBackgroundImage from "../assets/progress_screen.svg";
interface QuestionScreenProps {
  question: Questao;
  questionNumber: number;
  totalQuestions: number;
  onAnswer: (alternative: Alternativa) => void;
}

export default function QuestionScreen({
  question,
  onAnswer,
}: QuestionScreenProps) {
  return (
    <div className="w-screen h-screen relative">
      <img src={pogressBackgroundImage} alt={question.quest} />
      <div className="absolute top-4/12 left-8 w-11/12 bottom-8 flex flex-col">
        <div className="h-16">
          <h3 className="text-2xl mb-2 text-center flex-shrink-0">
            {question.quest}
          </h3>
        </div>

        <div className="flex flex-col gap-4 p-4 overflow-y-auto flex-1 max-h-120">
          {question.alternatives.map((alternative, index) => (
            <button
              key={index}
              className="border-2 border-white rounded-md p-4 transition-all hover:border-[#ffa800] flex-shrink-0 "
              onClick={() => onAnswer(alternative)}
            >
              {alternative.answer}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
