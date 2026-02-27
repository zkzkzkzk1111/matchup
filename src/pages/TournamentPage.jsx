import MatchCard from '../components/MatchCard';

export default function TournamentPage({ tournament }) {
  const { state, currentRound, currentMatch, pickWinner } = tournament;

  if (!currentMatch) return null;

  const { currentMatchIndex } = state;
  const total = currentRound.matches.length;
  const badge = `${currentRound.label} ${currentMatchIndex + 1}/${total} 진행중`;

  return (
    <div className="tournament-page">
      <div className="tournament-header">
        <div className="tournament-title">{state.title}</div>
        <span className="round-badge">{badge}</span>
      </div>

      <div className="match-area">
        <MatchCard item={currentMatch.left} onClick={() => pickWinner(currentMatch.left)} />
        <div className="vs-label">VS</div>
        <MatchCard item={currentMatch.right} onClick={() => pickWinner(currentMatch.right)} />
      </div>
    </div>
  );
}
