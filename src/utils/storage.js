const VERSION = 2;
const KEY = `idealtype_tournament_state_v${VERSION}`;

export function saveState(state) {
  try {
    localStorage.setItem(KEY, JSON.stringify(state));
  } catch (e) {
    console.warn('localStorage 저장 실패 (용량 초과 가능성). 이미지 크기를 줄여보세요.', e);
  }
}

export function loadState() {
  try {
    const raw = localStorage.getItem(KEY);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

export function clearState() {
  localStorage.removeItem(KEY);
}
