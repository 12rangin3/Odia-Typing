import { useEffect, useMemo, useRef, useState } from 'react';
import { ENGLISH_SPEED_PASSAGES, ODIA_SPEED_PASSAGES } from '../data/typingContent';
import { transliterateToOdia } from '../utils/transliterate';

const BEST_WPM_KEY = 'odia-studio-best-wpm';
const DURATIONS = [30, 60, 120];

function loadBestScores() {
  try {
    const raw = localStorage.getItem(BEST_WPM_KEY);
    return raw ? JSON.parse(raw) : { english: 0, odia: 0 };
  } catch {
    return { english: 0, odia: 0 };
  }
}

export default function SpeedTestPage({ dictIndex }) {
  const [mode, setMode] = useState('english'); // 'english' | 'odia'
  const [duration, setDuration] = useState(60);
  const [passageIdx, setPassageIdx] = useState(0);
  const [typed, setTyped] = useState('');
  const [status, setStatus] = useState('idle'); // 'idle' | 'running' | 'finished'
  const [timeLeft, setTimeLeft] = useState(60);
  const [bestScores, setBestScores] = useState(loadBestScores);

  const inputRef = useRef(null);

  const passages = mode === 'english' ? ENGLISH_SPEED_PASSAGES : ODIA_SPEED_PASSAGES;
  const activePassage = passages[passageIdx % passages.length];
  const targetText = mode === 'english' ? activePassage.text : activePassage.phonetic;

  const finishTest = (finalTyped, elapsedSec) => {
    setStatus('finished');
    let correct = 0;
    for (let i = 0; i < finalTyped.length; i += 1) {
      if (finalTyped[i] === targetText[i]) correct += 1;
    }
    const mins = Math.max(elapsedSec / 60, 1 / 60);
    const wpm = Math.round((correct / 5) / mins);

    setBestScores((prev) => {
      if (wpm > (prev[mode] || 0)) {
        const updated = { ...prev, [mode]: wpm };
        try {
          localStorage.setItem(BEST_WPM_KEY, JSON.stringify(updated));
        } catch {
          // Ignore storage error
        }
        return updated;
      }
      return prev;
    });
  };

  useEffect(() => {
    if (status !== 'running') return undefined;
    const interval = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          clearInterval(interval);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(interval);
  }, [status]);

  // Complete test when timer hits 0 via timeout-free check in handler/effect callback
  useEffect(() => {
    if (status === 'running' && timeLeft === 0) {
      const t = setTimeout(() => finishTest(typed, duration), 0);
      return () => clearTimeout(t);
    }
    return undefined;
  });

  const resetTest = (nextMode = mode, nextDuration = duration, nextIdx = passageIdx) => {
    setMode(nextMode);
    setDuration(nextDuration);
    setPassageIdx(nextIdx);
    setTyped('');
    setStatus('idle');
    setTimeLeft(nextDuration);
    requestAnimationFrame(() => inputRef.current?.focus());
  };

  const handleTyping = (e) => {
    if (status === 'finished') return;
    const val = e.target.value;

    if (status === 'idle' && val.length > 0) {
      setStatus('running');
    }
    setTyped(val);

    if (val.length >= targetText.length) {
      const elapsed = Math.max(duration - timeLeft, 1);
      finishTest(val, elapsed);
    }
  };

  const metrics = useMemo(() => {
    let correct = 0;
    let errors = 0;
    for (let i = 0; i < typed.length; i += 1) {
      if (typed[i] === targetText[i]) correct += 1;
      else errors += 1;
    }
    const elapsedSec = status === 'idle' ? 0 : Math.max(duration - timeLeft, 1);
    const wpm = elapsedSec > 0 ? Math.round((correct / 5) / (elapsedSec / 60)) : 0;
    const cpm = elapsedSec > 0 ? Math.round(correct / (elapsedSec / 60)) : 0;
    const accuracy = typed.length > 0 ? Math.round((correct / typed.length) * 100) : 100;
    const progress = Math.min(100, Math.round((typed.length / targetText.length) * 100));
    return { correct, errors, wpm, cpm, accuracy, progress };
  }, [typed, targetText, duration, timeLeft, status]);

  const odiaLivePreview = useMemo(() => {
    if (mode !== 'odia') return '';
    return transliterateToOdia(typed, dictIndex);
  }, [mode, typed, dictIndex]);

  return (
    <div className="page-container fade-slide-in">
      <div className="workspace-toolbar">
        <div>
          <h1 className="page-title">Typing Speed Test</h1>
          <p className="page-subtitle">
            Measure your real-time WPM, CPM, and accuracy in English or Odia phonetic mode.
          </p>
        </div>
        <div className="speed-best-badge">
          🏆 Best ({mode === 'english' ? 'EN' : 'OR'}): <strong>{bestScores[mode] || 0} WPM</strong>
        </div>
      </div>

      <div className="speed-controls-bar">
        <div className="segmented-control" role="group" aria-label="Language mode">
          <button
            type="button"
            className={`seg-btn ${mode === 'english' ? 'seg-btn-active' : ''}`}
            onClick={() => resetTest('english', duration, 0)}
          >
            English Test
          </button>
          <button
            type="button"
            className={`seg-btn ${mode === 'odia' ? 'seg-btn-active' : ''}`}
            onClick={() => resetTest('odia', duration, 0)}
          >
            Odia Phonetic Test
          </button>
        </div>

        <div className="segmented-control" role="group" aria-label="Test duration">
          {DURATIONS.map((sec) => (
            <button
              key={sec}
              type="button"
              className={`seg-btn ${duration === sec ? 'seg-btn-active' : ''}`}
              onClick={() => resetTest(mode, sec, passageIdx)}
            >
              {sec}s
            </button>
          ))}
        </div>

        <button
          type="button"
          className="mf-header-btn"
          onClick={() => resetTest(mode, duration, passageIdx + 1)}
        >
          Next Passage ↻
        </button>
      </div>

      <div className="stats-bar-grid">
        <div className="stat-pill stat-pill-highlight">
          <span>Time Left</span>
          <strong>{timeLeft}s</strong>
        </div>
        <div className="stat-pill">
          <span>Speed</span>
          <strong>{metrics.wpm} WPM</strong>
        </div>
        <div className="stat-pill">
          <span>Accuracy</span>
          <strong>{metrics.accuracy}%</strong>
        </div>
        <div className="stat-pill">
          <span>CPM</span>
          <strong>{metrics.cpm}</strong>
        </div>
        <div className="stat-pill">
          <span>Errors</span>
          <strong>{metrics.errors}</strong>
        </div>
      </div>

      <section className="mf-section-card speed-card">
        <div className="speed-passage-meta">
          <span>{activePassage.title}</span>
          <span>{metrics.progress}% completed</span>
        </div>

        <div className="speed-progress-track">
          <div className="speed-progress-fill" style={{ width: `${metrics.progress}%` }} />
        </div>

        {mode === 'odia' && (
          <div className="odia-target-reference">
            <span className="prompt-label">Target Odia:</span>
            <p>{activePassage.odia}</p>
          </div>
        )}

        <div className="speed-passage-display" onClick={() => inputRef.current?.focus()}>
          {targetText.split('').map((char, i) => {
            let cls = 'char-pending';
            if (i < typed.length) {
              cls = typed[i] === char ? 'char-correct' : 'char-wrong';
            } else if (i === typed.length && status !== 'finished') {
              cls = 'char-current';
            }
            return (
              <span key={i} className={cls}>
                {char}
              </span>
            );
          })}
        </div>

        <textarea
          ref={inputRef}
          className="mf-input-tool-textarea speed-input-box"
          rows={3}
          value={typed}
          onChange={handleTyping}
          disabled={status === 'finished'}
          placeholder={
            status === 'idle'
              ? 'Click here and start typing — the timer begins on your first keystroke...'
              : 'Keep typing...'
          }
          spellCheck={false}
        />

        {mode === 'odia' && (
          <div className="mf-output-area mf-output-filled speed-odia-preview">
            {odiaLivePreview || 'ଓଡ଼ିଆ ପ୍ରିଭ୍ୟୁ ଏଠାରେ ଦେଖାଯିବ...'}
          </div>
        )}

        <div className="mf-copy-btn-row">
          <button
            type="button"
            className="mf-copy-btn"
            onClick={() => resetTest(mode, duration, passageIdx)}
          >
            {status === 'finished' ? 'Try Again' : 'Restart Test'}
          </button>
        </div>

        {status === 'finished' && (
          <div className="speed-result-banner fade-slide-in">
            <h3>Test Complete!</h3>
            <p>
              You typed at <strong>{metrics.wpm} WPM</strong> ({metrics.cpm} CPM) with{' '}
              <strong>{metrics.accuracy}% accuracy</strong> and {metrics.errors} errors.
            </p>
          </div>
        )}
      </section>
    </div>
  );
}
