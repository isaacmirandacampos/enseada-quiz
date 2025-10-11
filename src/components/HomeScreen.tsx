import initialScreen from "../assets/initial_screen.svg";
interface HomeScreenProps {
  onStart: () => void;
}

export default function HomeScreen({ onStart }: HomeScreenProps) {
  return (
    <div className="relative">
      <img className="w-screen h-screen" src={initialScreen} alt="Quiz Logo" />
      <button
        className="absolute top-2/3 right-1/3 bg-transparent rounded-4xl text-4xl border-4 p-4 px-14 font-bold border-white"
        onClick={onStart}
      >
        Play
      </button>
    </div>
  );
}
