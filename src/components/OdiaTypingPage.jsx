import { useMemo, useRef, useState } from 'react';
import { KEYBOARD_ROWS, SHIFTED_TRACKED_KEYS } from '../data/keyboardLayout';
import { transliterateToOdia } from '../utils/transliterate';
import FaqModal from './FaqModal';
import OdiaKeyboard from './OdiaKeyboard';

export default function OdiaTypingPage({
  dictIndex,
  customWordCount,
  onOpenCustomWords,
  isKeyboardVisible,
  setIsKeyboardVisible,
}) {
  const [englishInput, setEnglishInput] = useState('');
  const [pressedKey, setPressedKey] = useState(null);
  const [pressedShiftedKey, setPressedShiftedKey] = useState(null);
  const [copied, setCopied] = useState(false);
  const [isFaqVisible, setIsFaqVisible] = useState(false);

  const textareaRef = useRef(null);
  const keyTimerRef = useRef(null);

  const odiaOutput = useMemo(
    () => transliterateToOdia(englishInput, dictIndex),
    [englishInput, dictIndex],
  );

  const wordCount = useMemo(() => {
    const trimmed = odiaOutput.trim();
    return trimmed ? trimmed.split(/\s+/).length : 0;
  }, [odiaOutput]);

  const handleKeyDown = (e) => {
    if (keyTimerRef.current) clearTimeout(keyTimerRef.current);

    if (e.shiftKey && e.key.length === 1 && SHIFTED_TRACKED_KEYS.has(e.key.toUpperCase())) {
      setPressedShiftedKey(e.key.toUpperCase());
      setPressedKey(null);
      keyTimerRef.current = setTimeout(() => setPressedShiftedKey(null), 300);
      return;
    }

    for (const row of KEYBOARD_ROWS) {
      for (const item of row) {
        if (item.en && (item.en.toLowerCase() === e.key.toLowerCase() || item.en === e.key)) {
          setPressedKey(item.en);
          setPressedShiftedKey(null);
          keyTimerRef.current = setTimeout(() => setPressedKey(null), 300);
          return;
        }
      }
    }
  };

  const handleKeyUp = (e) => {
    if (e.shiftKey && e.key.length === 1 && SHIFTED_TRACKED_KEYS.has(e.key.toUpperCase())) {
      setPressedShiftedKey(null);
    }
  };

  const handleVirtualKeyPress = ({ char, action }) => {
    const el = textareaRef.current;
    const start = el ? el.selectionStart : englishInput.length;
    const end = el ? el.selectionEnd : englishInput.length;

    let nextValue = englishInput;
    let nextCursor = start;

    if (action === 'backspace') {
      if (start !== end) {
        nextValue = englishInput.slice(0, start) + englishInput.slice(end);
        nextCursor = start;
      } else if (start > 0) {
        nextValue = englishInput.slice(0, start - 1) + englishInput.slice(end);
        nextCursor = start - 1;
      }
    } else if (action === 'enter') {
      nextValue = englishInput.slice(0, start) + '\n' + englishInput.slice(end);
      nextCursor = start + 1;
    } else if (action === 'tab') {
      nextValue = englishInput.slice(0, start) + '  ' + englishInput.slice(end);
      nextCursor = start + 2;
    } else if (action === 'space') {
      nextValue = englishInput.slice(0, start) + ' ' + englishInput.slice(end);
      nextCursor = start + 1;
    } else if (char) {
      nextValue = englishInput.slice(0, start) + char + englishInput.slice(end);
      nextCursor = start + char.length;
    }

    setEnglishInput(nextValue);

    requestAnimationFrame(() => {
      if (el) {
        el.focus();
        el.setSelectionRange(nextCursor, nextCursor);
      }
    });
  };

  const handleCopy = async () => {
    if (!odiaOutput) return;
    try {
      await navigator.clipboard.writeText(odiaOutput);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      alert('Copy failed. Please select and copy manually.');
    }
  };

  const handleDownload = () => {
    if (!odiaOutput) return;
    const blob = new Blob([odiaOutput], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'odia-text.txt';
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="page-container fade-slide-in">
      <div className="workspace-toolbar">
        <div>
          <h1 className="page-title">ଓଡ଼ିଆ Typing Studio</h1>
          <p className="page-subtitle">
            Phonetic + Virtual Keyboard transliteration with live Odia Unicode output.
          </p>
        </div>
        <div className="toolbar-actions">
          <button
            type="button"
            className={`mf-header-btn ${isKeyboardVisible ? 'mf-header-btn-active' : ''}`}
            onClick={() => setIsKeyboardVisible((v) => !v)}
          >
            ଓଡ଼ିଆ KEYBOARD {isKeyboardVisible ? '▲' : '▼'}
          </button>
          <button type="button" className="mf-header-btn" onClick={onOpenCustomWords}>
            Custom Words{customWordCount > 0 ? ` (${customWordCount})` : ''}
          </button>
          <button type="button" className="mf-header-btn" onClick={() => setIsFaqVisible(true)}>
            FAQ / Guide
          </button>
        </div>
      </div>

      <section className="mf-section-card">
        <div className="mf-section-content mf-two-col">
          <div className="mf-input-tool-block">
            <div className="mf-field-header">
              <label htmlFor="odia-english-input" className="mf-input-tool-label">
                English / Phonetic Input
              </label>
              {englishInput && (
                <button
                  type="button"
                  className="mf-clear-btn"
                  onClick={() => {
                    setEnglishInput('');
                    textareaRef.current?.focus();
                  }}
                >
                  Clear
                </button>
              )}
            </div>

            <textarea
              ref={textareaRef}
              id="odia-english-input"
              value={englishInput}
              onChange={(e) => setEnglishInput(e.target.value)}
              onKeyDown={handleKeyDown}
              onKeyUp={handleKeyUp}
              placeholder="Type in English...(Ex: Phonetic=>[kandhamal=କନ୍ଧମାଳ] + Virtual=>[k+nfD+m+a+l=କନ୍ଧମାଳ])"
              rows={2}
              className="mf-input-tool-textarea"
              spellCheck={false}
            />

            <div className="mf-field-header">
              <label htmlFor="odia-output-area" className="mf-output-label">
                Odia Output
              </label>
              <span className="mf-stats-badge">
                {wordCount} {wordCount === 1 ? 'word' : 'words'} · {odiaOutput.length} chars
              </span>
            </div>

            <div
              id="odia-output-area"
              className={`mf-output-area ${odiaOutput ? 'mf-output-filled' : ''}`}
              aria-live="polite"
            >
              {odiaOutput || 'ଆପଣଙ୍କର ଓଡ଼ିଆ ଲେଖା ଏଠାରେ ଦେଖାଯିବ...'}
            </div>

            <div className="mf-copy-btn-row">
              <button
                type="button"
                className="mf-secondary-btn"
                onClick={handleDownload}
                disabled={!odiaOutput}
              >
                Download .txt
              </button>

              <button
                type="button"
                className="mf-copy-btn"
                onClick={handleCopy}
                disabled={!odiaOutput}
              >
                {copied ? 'Copied! ✓' : 'Copy Odia Text'}
              </button>
            </div>
          </div>
        </div>
      </section>

      <OdiaKeyboard
        visible={isKeyboardVisible}
        onClose={() => setIsKeyboardVisible(false)}
        pressedKey={pressedKey}
        pressedShiftedKey={pressedShiftedKey}
        onVirtualKeyPress={handleVirtualKeyPress}
      />

      <FaqModal
        visible={isFaqVisible}
        onClose={() => setIsFaqVisible(false)}
        onTryExample={(sample) => {
          setEnglishInput(sample);
          textareaRef.current?.focus();
        }}
      />
    </div>
  );
}
