interface HomeScreenProps {
  onStart: () => void;
}

export default function HomeScreen({ onStart }: HomeScreenProps) {
  return (
    <div className="home-screen">
      <h1>Quiz de Arquétipos</h1>
      <p>Descubra qual arquétipo representa você!</p>
      <button className="btn-primary" onClick={onStart}>
        Iniciar Quiz
      </button>
    </div>
  );
}
