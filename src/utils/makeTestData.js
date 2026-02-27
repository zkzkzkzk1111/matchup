const TEST_ITEMS = [
  { name: '신라면',    color: '#ef4444', emoji: '🍜' },
  { name: '진라면',    color: '#f97316', emoji: '🍜' },
  { name: '육개장',    color: '#eab308', emoji: '🥘' },
  { name: '불닭볶음면', color: '#22c55e', emoji: '🔥' },
  { name: '짜파게티',  color: '#06b6d4', emoji: '🍝' },
  { name: '너구리',    color: '#8b5cf6', emoji: '🦝' },
  { name: '새우탕',    color: '#ec4899', emoji: '🦐' },
  { name: '참깨라면',  color: '#78716c', emoji: '🌾' },
  { name: '열라면',    color: '#dc2626', emoji: '🌶️' },
  { name: '튀김우동',  color: '#d97706', emoji: '🍢' },
  { name: '삼양라면',  color: '#16a34a', emoji: '🍜' },
  { name: '김치사발면', color: '#ca8a04', emoji: '🥬' },
  { name: '진짬뽕',    color: '#7c3aed', emoji: '🫕' },
  { name: '생생우동',  color: '#0e7490', emoji: '🍜' },
  { name: '까르보불닭', color: '#1d4ed8', emoji: '🧀' },
  { name: '팔도비빔면', color: '#9f1239', emoji: '🥗' },
];

function makeSvgBase64(emoji, color) {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="200" height="200">
    <rect width="200" height="200" fill="${color}"/>
    <text x="100" y="120" font-size="90" text-anchor="middle" dominant-baseline="middle">${emoji}</text>
  </svg>`;
  return 'data:image/svg+xml;base64,' + btoa(unescape(encodeURIComponent(svg)));
}

export function makeTestData() {
  return TEST_ITEMS.map(({ name, color, emoji }) => ({
    id: crypto.randomUUID(),
    name,
    imageBase64: makeSvgBase64(emoji, color),
  }));
}
