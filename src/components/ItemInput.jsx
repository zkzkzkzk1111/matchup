import { useRef } from 'react';
import { fileToBase64 } from '../utils/imageToBase64';

export default function ItemInput({ index, item, onChange }) {
  const fileRef = useRef(null);

  async function handleFile(e) {
    const file = e.target.files[0];
    if (!file) return;
    const base64 = await fileToBase64(file);
    onChange({ ...item, imageBase64: base64 });
  }

  return (
    <div className="item-input">
      <div className="item-input-header">
        <span className="item-num">{index + 1}</span>
        <button
          type="button"
          className="item-img-btn"
          onClick={() => fileRef.current.click()}
          title="이미지 선택"
        >
          {item.imageBase64 ? (
            <img src={item.imageBase64} alt="" />
          ) : (
            <span className="item-img-placeholder">+</span>
          )}
        </button>
        <input
          className="item-name-input"
          placeholder={`항목 ${index + 1}`}
          value={item.name}
          onChange={e => onChange({ ...item, name: e.target.value })}
        />
      </div>
      <input
        ref={fileRef}
        type="file"
        accept="image/*"
        style={{ display: 'none' }}
        onChange={handleFile}
      />
    </div>
  );
}
