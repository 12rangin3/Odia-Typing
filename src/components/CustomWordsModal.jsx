import { useState } from 'react';

export default function CustomWordsModal({
  visible,
  onClose,
  customWords,
  onAddWord,
  onRemoveWord,
}) {
  const [keyInput, setKeyInput] = useState('');
  const [valueInput, setValueInput] = useState('');
  const [isRegex, setIsRegex] = useState(false);

  if (!visible) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    const trimmedKey = keyInput.trim();
    const trimmedVal = valueInput.trim();
    if (!trimmedKey || !trimmedVal) return;
    onAddWord({ key: trimmedKey, value: trimmedVal, regex: isRegex });
    setKeyInput('');
    setValueInput('');
    setIsRegex(false);
  };

  return (
    <div className="mf-modal-backdrop" onClick={onClose} role="dialog" aria-modal="true" aria-label="Custom Word Mappings">
      <div className="mf-modal-card swm-modal-card" onClick={(e) => e.stopPropagation()}>
        <div className="mf-modal-header">
          <h2>Custom Word Mappings</h2>
          <button type="button" className="mf-modal-close" onClick={onClose} aria-label="Close">
            ×
          </button>
        </div>

        <div className="mf-modal-body">
          <p className="swm-hint">
            Add your own English-to-Odia shortcuts. Custom mappings override the built-in dictionary and are saved in your browser.
          </p>

          <form className="swm-add-row" onSubmit={handleSubmit}>
            <input
              type="text"
              placeholder="English key (e.g. bhubaneswar)"
              value={keyInput}
              onChange={(e) => setKeyInput(e.target.value)}
            />
            <input
              type="text"
              placeholder="Odia value (e.g. ଭୁବନେଶ୍ୱର)"
              value={valueInput}
              onChange={(e) => setValueInput(e.target.value)}
            />
            <label className="swm-regex-label">
              <input
                type="checkbox"
                checked={isRegex}
                onChange={(e) => setIsRegex(e.target.checked)}
              />
              Regex
            </label>
            <button type="submit" className="swm-add">
              Add
            </button>
          </form>

          <div className="swm-list">
            {customWords.length === 0 ? (
              <p className="swm-empty">No custom words added yet.</p>
            ) : (
              customWords.map((item, idx) => (
                <div key={`${item.key}-${idx}`} className="swm-row">
                  <span className="swm-key">{item.key}</span>
                  <span className="swm-arrow">→</span>
                  <span className="swm-value">{item.value}</span>
                  {item.regex && <span className="swm-regex">(regex)</span>}
                  <button
                    type="button"
                    className="swm-del"
                    onClick={() => onRemoveWord(idx)}
                  >
                    Delete
                  </button>
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
