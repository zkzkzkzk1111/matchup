const PLACEHOLDER_COLORS = [
  '#7c3aed', '#db2777', '#0ea5e9', '#16a34a',
  '#ea580c', '#0891b2', '#9333ea', '#65a30d',
];
function getColor(id) {
  let hash = 0;
  for (const ch of id) hash = (hash * 31 + ch.charCodeAt(0)) & 0xffffffff;
  return PLACEHOLDER_COLORS[Math.abs(hash) % PLACEHOLDER_COLORS.length];
}

export default function ResultPage({ tournament }) {
  const { state, restart } = tournament;
  const { winner, title } = state;

  if (!winner) return null;

  return (
    <div className="result-page">
      <div className="result-crown">👑</div>
      <div className="result-title">{title} 최종 우승</div>

      <div className="result-card">
        {winner.imageBase64 ? (
          <img className="result-card-image" src={winner.imageBase64} alt={winner.name} />
        ) : (
          <div className="result-card-placeholder" style={{ background: getColor(winner.id) }}>
            {winner.name.charAt(0) || '?'}
          </div>
        )}
        <div className="result-name">{winner.name}</div>
      </div>

      <p className="result-subtitle">당신의 최애가 선택되었습니다!</p>

      <button className="btn btn-primary" onClick={restart}>
        다시 시작하기
      </button>
    </div>
  );
}
