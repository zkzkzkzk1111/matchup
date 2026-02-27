import { useState } from 'react';
import ItemInput from '../components/ItemInput';
import { makeTestData } from '../utils/makeTestData';

const ITEM_COUNT = 16;

function makeItem() {
  return { id: crypto.randomUUID(), name: '', imageBase64: null };
}

function makeItems() {
  return Array.from({ length: ITEM_COUNT }, makeItem);
}

export default function SetupPage({ tournament }) {
  const [title, setTitle] = useState('라면 이상형 월드컵');
  const [items, setItems] = useState(makeTestData);

  function handleFillTest() {
    setTitle('음식 이상형 월드컵');
    setItems(makeTestData());
  }

  function handleChange(index, updated) {
    setItems(prev => prev.map((it, i) => i === index ? updated : it));
  }

  function handleStart() {
    const valid = items.filter(it => it.name.trim());
    if (valid.length < 2) {
      alert('최소 2개 이상의 이름을 입력해주세요.');
      return;
    }
    // 이름 있는 항목만, 16개 미만이면 유효 항목으로 채움
    const toUse = valid.length >= ITEM_COUNT
      ? valid.slice(0, ITEM_COUNT)
      : padToPowerOf2(valid);
    tournament.startTournament(title.trim() || '이상형 월드컵', toUse);
  }

  const filledCount = items.filter(it => it.name.trim()).length;

  return (
    <div className="setup-page">
      <h1>이상형 월드컵</h1>
      <p className="subtitle">항목을 입력하고 토너먼트를 시작하세요</p>

      <input
        className="setup-title-input"
        placeholder="토너먼트 제목"
        value={title}
        onChange={e => setTitle(e.target.value)}
      />

      <div className="items-grid">
        {items.map((item, i) => (
          <ItemInput
            key={item.id}
            index={i}
            item={item}
            onChange={updated => handleChange(i, updated)}
          />
        ))}
      </div>

      <div className="setup-actions">
        <button className="btn btn-ghost" onClick={handleFillTest}>
          테스트 데이터 채우기
        </button>
        <button
          className="btn btn-primary"
          onClick={handleStart}
          disabled={filledCount < 2}
        >
          시작하기 ({filledCount}개 입력됨)
        </button>
      </div>
    </div>
  );
}

function padToPowerOf2(items) {
  const sizes = [2, 4, 8, 16];
  const target = sizes.find(n => n >= items.length) ?? 16;
  // 부족하면 더미 항목으로 채우지 않고, 그냥 있는 것만 사용
  // bracket.js는 짝수개만 처리하므로 홀수면 마지막 1개 버림
  const even = items.length % 2 === 0 ? items : items.slice(0, items.length - 1);
  return even.slice(0, target);
}
