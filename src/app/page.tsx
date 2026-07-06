import Prologue from "@/components/sections/Prologue";
import Dichotomy from "@/components/sections/Dichotomy";
import Archives from "@/components/sections/Archives";
import Laboratory from "@/components/sections/Laboratory";
import NeuralNet from "@/components/sections/NeuralNet";
import Logbook from "@/components/sections/Logbook";
import Epilogue from "@/components/sections/Epilogue";

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col w-full">
      <Prologue />
      <Dichotomy />
      <Archives />
      <Laboratory />
      <NeuralNet />
      <Logbook />
      <Epilogue />
    </main>
  );
}
