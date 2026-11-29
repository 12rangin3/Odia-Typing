import { useMemo, useRef, useState } from 'react';

const PRACTICE_PROMPTS = [
  'Practice consistent finger placement on the home row keys to improve rhythm and reduce typing fatigue.',
  'Clear communication begins with clean writing, accurate punctuation, and steady typing pace.',
  'Odisha is famous for its rich heritage, classical dance, ancient temples, and vibrant coastal beauty.',
];

export default function EnglishTypingPage() {
  const [text, setText] = useState('');
  const [startedAt, setStartedAt] = useState(null);
  const [now, setNow] = useState(() => Date.now());
  const [promptIndex, setPromptIndex] = useState(0);
  const [copied, setCopied] = useState(false);
  const textareaRef = useRef(null);

  const stats = useMemo(() => {
    const trimmed = text.trim();
    const words = trimmed ? trimmed.split(/\s+/).length : 0;
    const chars = text.length;
    const charsNoSpaces = text.replace(/\s/g, '').length;
    const sentences = trimmed ? trimmed.split(/[.!?]+/).filter((s) => s.trim()).length : 0;
    const elapsedMinutes = startedAt ? Math.max((now - startedAt) / 60000, 1 / 60) : 0;
    const wpm = startedAt && words > 0 ? Math.round((chars / 5) / elapsedMinutes) : 0;
    return { words, chars, charsNoSpaces, sentences, wpm };
  }, [text, startedAt, now]);

  const handleChange = (e) => {
    const val = e.target.value;
    if (!startedAt && val.length > 0) {
      setStartedAt(Date.now());
    }
    if (val.length === 0) {
      setStartedAt(null);
    }
    setNow(Date.now());
    setText(val);
  };

  const toTitleCase = () => {
    setText((prev) =>
      prev.replace(/\w\S*/g, (word) => word[0].toUpperCase() + word.slice(1).toLowerCase()),
    );
  };

  const handleCopy = async () => {
    if (!text) return;
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      alert('Copy failed.');
    }
  };

  const handleDownload = () => {
    if (!text) return;
    const blob = new Blob([text], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'english-typing.txt';
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="page-container fade-slide-in">
      <div className="workspace-toolbar">
        <div>
          <h1 className="page-title">English Typing Studio</h1>
          <p className="page-subtitle">
            Practice fluent English typing with live speed stats and quick text formatting tools.
          </p>
        </div>
        <button
          type="button"
          className="mf-header-btn"
          onClick={() => setPromptIndex((prev) => (prev + 1) % PRACTICE_PROMPTS.length)}
        >
          New Practice Prompt ↻
        </button>
      </div>

      <div className="prompt-strip">
        <span className="prompt-label">Practice Prompt:</span>
        <p className="prompt-text">{PRACTICE_PROMPTS[promptIndex]}</p>
      </div>

      <div className="stats-bar-grid">
        <div className="stat-pill">
          <span>Words</span>
          <strong>{stats.words}</strong>
        </div>
        <div className="stat-pill">
          <span>Characters</span>
          <strong>{stats.chars}</strong>
        </div>
        <div className="stat-pill">
          <span>No Spaces</span>
          <strong>{stats.charsNoSpaces}</strong>
        </div>
        <div className="stat-pill">
          <span>Sentences</span>
          <strong>{stats.sentences}</strong>
        </div>
        <div className="stat-pill stat-pill-highlight">
          <span>Live Pace</span>
          <strong>{stats.wpm} WPM</strong>
        </div>
      </div>

      <section className="mf-section-card">
        <div className="mf-input-tool-block">
          <div className="mf-field-header">
            <label htmlFor="english-editor" className="mf-input-tool-label">
              English Typing Pad
            </label>
            <div className="format-btn-group">
              <button
                type="button"
                className="mf-mini-btn"
                onClick={() => setText((t) => t.toUpperCase())}
                disabled={!text}
              >
                UPPERCASE
              </button>
              <button
                type="button"
                className="mf-mini-btn"
                onClick={() => setText((t) => t.toLowerCase())}
                disabled={!text}
              >
                lowercase
              </button>
              <button
                type="button"
                className="mf-mini-btn"
                onClick={toTitleCase}
                disabled={!text}
              >
                Title Case
              </button>
              <button
                type="button"
                className="mf-mini-btn"
                onClick={() => setText((t) => t.replace(/\s+/g, ' ').trim())}
                disabled={!text}
              >
                Clean Spaces
              </button>
              {text && (
                <button
                  type="button"
                  className="mf-clear-btn"
                  onClick={() => {
                    setText('');
                    setStartedAt(null);
                    textareaRef.current?.focus();
                  }}
                >
                  Clear
                </button>
              )}
            </div>
          </div>

          <textarea
            ref={textareaRef}
            id="english-editor"
            className="mf-input-tool-textarea english-editor-area"
            rows={7}
            value={text}
            onChange={handleChange}
            placeholder="Start typing in English here, or practice copying the prompt above..."
          />

          <div className="mf-copy-btn-row">
            <button
              type="button"
              className="mf-secondary-btn"
              onClick={handleDownload}
              disabled={!text}
            >
              Download .txt
            </button>
            <button
              type="button"
              className="mf-copy-btn"
              onClick={handleCopy}
              disabled={!text}
            >
              {copied ? 'Copied! ✓' : 'Copy English Text'}
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
