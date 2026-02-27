const PLACEHOLDER_COLORS = [
  '#7c3aed', '#db2777', '#0ea5e9', '#16a34a',
  '#ea580c', '#0891b2', '#9333ea', '#65a30d',
];

function getColor(id) {
  let hash = 0;
  for (const ch of id) hash = (hash * 31 + ch.charCodeAt(0)) & 0xffffffff;
  return PLACEHOLDER_COLORS[Math.abs(hash) % PLACEHOLDER_COLORS.length];
}

export default function MatchCard({ item, onClick }) {
  const firstChar = item.name.charAt(0) || '?';
  const bg = getColor(item.id);

  return (
    <div className="match-card" onClick={onClick} role="button" tabIndex={0}
      onKeyDown={e => e.key === 'Enter' && onClick()}>
      {item.imageBase64 ? (
        <img className="match-card-image" src={item.imageBase64} alt={item.name} />
      ) : (
        <div className="match-card-placeholder" style={{ background: bg }}>
          {firstChar}
        </div>
      )}
      <div className="match-card-name">{item.name}</div>
    </div>
  );
}
