import initialScreen from "../assets/initial_screen.svg";
interface HomeScreenProps {
  onStart: () => void;
}

export default function HomeScreen({ onStart }: HomeScreenProps) {
  return (
    <div className="flex justify-center h-dvh overflow-hidden">
      <div className="relative w-fit">
        <img
          className="w-full h-full object-cover md:object-contain"
          src={initialScreen}
          alt="Quiz Logo"
        />
        <button
          className="absolute top-2/3 left-2/4 -translate-x-1/2 bg-transparent rounded-4xl border-4 p-4 px-14 font-bold border-white hover:bg-white hover:text-black transition-all"
          onClick={onStart}
        >
          Play
        </button>
      </div>
    </div>
  );
}
