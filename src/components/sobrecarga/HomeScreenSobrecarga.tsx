import initialScreen from "../../assets/sobrecarga_questions_screen.svg";

interface HomeScreenSobrecargaProps {
  onStart: () => void;
}

export default function HomeScreenSobrecarga({
  onStart,
}: HomeScreenSobrecargaProps) {
  return (
    <div className="relative h-dvh w-full">
      <img
        className="w-full h-full object-cover md:object-contain"
        src={initialScreen}
        alt="Quiz Sobrecarga"
      />
      <div className="absolute top-[55%] w-full flex flex-col items-center justify-center gap-4 p-8">
        <button
          className="bg-transparent rounded-4xl portrait:text-4xl landscape:text-2xl xl:text-4xl border-4 portrait:p-4 portrait:px-14 landscape:p-3 landscape:px-10 xl:p-4 xl:px-14 font-bold border-white text-white hover:bg-white hover:text-black transition-all mt-4"
          onClick={onStart}
        >
          Play
        </button>
      </div>
    </div>
  );
}
