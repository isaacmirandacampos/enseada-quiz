import type {
  QuestaoSobrecarga,
  AlternativaSobrecarga,
} from "../../types-sobrecarga";
import progressBackgroundImage from "../../assets/sobrecarga_questions_screen.svg";

interface QuestionScreenSobrecargaProps {
  question: QuestaoSobrecarga;
  questionNumber: number;
  totalQuestions: number;
  onAnswer: (alternative: AlternativaSobrecarga) => void;
}

export default function QuestionScreenSobrecarga({
  question,
  onAnswer,
}: QuestionScreenSobrecargaProps) {
  return (
    <div className="relative flex justify-center h-dvh">
      <img
        src={progressBackgroundImage}
        alt={question.quest}
        className="h-full object-cover md:object-contain"
      />
      <div className="absolute md:max-w-[700px] xl:max-w-[700px] mx-auto top-[38%] left-4 right-4 flex flex-col sm:px-6 px-2 md:px-14 py-2">
        <div className="p-4">
          <h3 className="text-md landscape:text-base md:text-2xl text-center font-semibold">
            {question.quest}
          </h3>
        </div>

        <div className="flex flex-col gap-3 xl:gap-4 max-h-52 xl:p-4 overflow-y-auto flex-1">
          {question.alternatives.map((alternative, index) => (
            <button
              key={index}
              className="border-2 border-white rounded-md p-2 xl:p-4 portrait:text-base landscape:text-sm xl:text-base transition-all hover:border-[#ffa800] hover:bg-[#ffa800]/10 flex-shrink-0 text-left"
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
