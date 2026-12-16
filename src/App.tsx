import { DocumentTitle } from "@/components/DocumentTitle";
import { PlayerAudioEngine } from "@/features/player/PlayerAudioEngine";
import { AppRoutes } from "@/routes/AppRoutes";

function App() {
  return (
    <>
      <DocumentTitle />
      <PlayerAudioEngine />
      <AppRoutes />
    </>
  );
}

export default App;