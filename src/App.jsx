import { useTournament } from './hooks/useTournament';
import SetupPage from './pages/SetupPage';
import TournamentPage from './pages/TournamentPage';
import ResultPage from './pages/ResultPage';

function App() {
  const tournament = useTournament();
  const { state } = tournament;

  return (
    <div className="app">
      {state.screen === 'setup' && <SetupPage tournament={tournament} />}
      {state.screen === 'tournament' && <TournamentPage tournament={tournament} />}
      {state.screen === 'result' && <ResultPage tournament={tournament} />}
    </div>
  );
}

export default App;
