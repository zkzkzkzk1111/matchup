export function getRoundLabel(totalItems) {
  const labels = { 16: '16강', 8: '8강', 4: '4강', 2: '결승' };
  return labels[totalItems] ?? `${totalItems}강`;
}

export function buildRound(items) {
  const label = getRoundLabel(items.length);
  const matches = [];
  for (let i = 0; i < items.length; i += 2) {
    matches.push({ left: items[i], right: items[i + 1], winner: null });
  }
  return { label, matches };
}
