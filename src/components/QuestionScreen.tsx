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
    <div className="flex justify-center h-dvh overflow-hidden">
      <div className="relative w-fit">
        <img
          src={pogressBackgroundImage}
          alt={question.quest}
          className="w-full h-full object-cover landscape:object-contain"
        />
        <div className="absolute top-[33%] left-4 right-4 bottom-8 flex flex-col">
          <div className="min-h-16">
            <h3 className="text-xl md:text-2xl text-center font-semibold">
              {question.quest}
            </h3>
          </div>

          <div className="flex flex-col gap-3 p-2 xl:p-4 max-h-[calc(100%-15%-4rem)] overflow-y-auto flex-1">
            {question.alternatives.map((alternative, index) => (
              <button
                key={index}
                className="border-2 border-white rounded-md p-4 text-base xl:text-base transition-all hover:border-[#ffa800] hover:bg-[#ffa800]/10 flex-shrink-0 text-left"
                onClick={() => onAnswer(alternative)}
              >
                {alternative.answer}
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
