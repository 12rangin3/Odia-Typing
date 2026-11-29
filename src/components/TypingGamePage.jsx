import { useCallback, useEffect, useRef, useState } from 'react';
import { ENGLISH_GAME_WORDS, ODIA_GAME_WORDS } from '../data/typingContent';

const HIGH_SCORE_KEY = 'odia-studio-game-highscore';

const DIFFICULTIES = {
  easy: { label: 'Easy', speed: 0.42, spawnMs: 2200 },
  normal: { label: 'Normal', speed: 0.68, spawnMs: 1700 },
  hard: { label: 'Hard', speed: 0.98, spawnMs: 1250 },
};

function loadHighScore() {
  try {
    return Number(localStorage.getItem(HIGH_SCORE_KEY)) || 0;
  } catch {
    return 0;
  }
}

export default function TypingGamePage() {
  const [mode, setMode] = useState('english'); // 'english' | 'odia'
  const [difficulty, setDifficulty] = useState('normal');
  const [phase, setPhase] = useState('ready'); // 'ready' | 'playing' | 'paused' | 'gameover'
  const [words, setWords] = useState([]);
  const [typedWord, setTypedWord] = useState('');
  const [score, setScore] = useState(0);
  const [combo, setCombo] = useState(0);
  const [lives, setLives] = useState(3);
  const [wordsCleared, setWordsCleared] = useState(0);
  const [burstText, setBurstText] = useState('');
  const [highScore, setHighScore] = useState(loadHighScore);

  const inputRef = useRef(null);
  const nextIdRef = useRef(1);

  const level = Math.floor(wordsCleared / 8) + 1;

  const pickWord = useCallback(() => {
    if (mode === 'english') {
      const prompt = ENGLISH_GAME_WORDS[Math.floor(Math.random() * ENGLISH_GAME_WORDS.length)];
      return { prompt, odia: '' };
    }
    return ODIA_GAME_WORDS[Math.floor(Math.random() * ODIA_GAME_WORDS.length)];
  }, [mode]);

  const startGame = () => {
    setWords([]);
    setTypedWord('');
    setScore(0);
    setCombo(0);
    setLives(3);
    setWordsCleared(0);
    setBurstText('');
    setPhase('playing');
    requestAnimationFrame(() => inputRef.current?.focus());
  };

  // Spawn falling words
  useEffect(() => {
    if (phase !== 'playing') return undefined;
    const cfg = DIFFICULTIES[difficulty];
    const spawnDelay = Math.max(700, cfg.spawnMs - (level - 1) * 90);

    const spawnNow = () => {
      const picked = pickWord();
      setWords((prev) => {
        if (prev.length >= 7) return prev;
        return [
          ...prev,
          {
            id: nextIdRef.current++,
            prompt: picked.prompt,
            odia: picked.odia,
            x: Math.floor(8 + Math.random() * 72),
            y: 4,
          },
        ];
      });
    };

    const initialTimer = setTimeout(spawnNow, 250);
    const interval = setInterval(spawnNow, spawnDelay);
    return () => {
      clearTimeout(initialTimer);
      clearInterval(interval);
    };
  }, [phase, difficulty, level, pickWord]);

  // Move falling words smoothly
  useEffect(() => {
    if (phase !== 'playing') return undefined;
    const cfg = DIFFICULTIES[difficulty];
    const step = cfg.speed + (level - 1) * 0.1;

    const ticker = setInterval(() => {
      setWords((prev) => {
        const surviving = [];
        let missed = 0;

        for (const w of prev) {
          const nextY = w.y + step;
          if (nextY >= 86) {
            missed += 1;
          } else {
            surviving.push({ ...w, y: nextY });
          }
        }

        if (missed > 0) {
          setCombo(0);
          setLives((currLives) => {
            const updated = Math.max(0, currLives - missed);
            if (updated === 0) {
              setPhase('gameover');
            }
            return updated;
          });
        }
        return surviving;
      });
    }, 60);

    return () => clearInterval(ticker);
  }, [phase, difficulty, level]);

  const handleInputChange = (e) => {
    const val = e.target.value;
    setTypedWord(val);

    const cleaned = val.trim().toLowerCase();
    if (!cleaned) return;

    const matchedIndex = words.findIndex((w) => w.prompt.toLowerCase() === cleaned);
    if (matchedIndex !== -1) {
      const target = words[matchedIndex];
      const nextCombo = combo + 1;
      const gained = (10 + target.prompt.length * 2) * Math.min(4, 1 + Math.floor(nextCombo / 4));
      const nextScore = score + gained;

      setWords((prev) => prev.filter((w) => w.id !== target.id));
      setTypedWord('');
      setCombo(nextCombo);
      setScore(nextScore);
      setWordsCleared((c) => c + 1);
      setBurstText(`+${gained} ${target.odia || target.prompt}!`);

      if (nextScore > highScore) {
        setHighScore(nextScore);
        try {
          localStorage.setItem(HIGH_SCORE_KEY, String(nextScore));
        } catch {
          // Ignore storage error
        }
      }
    }
  };

  return (
    <div className="page-container fade-slide-in">
      <div className="workspace-toolbar">
        <div>
          <h1 className="page-title">Word Blitz Typing Game</h1>
          <p className="page-subtitle">
            Type falling words before they reach the floor to build streaks and level up!
          </p>
        </div>
        <div className="speed-best-badge">
          🏆 High Score: <strong>{highScore}</strong>
        </div>
      </div>

      <div className="speed-controls-bar">
        <div className="segmented-control" role="group" aria-label="Game word language">
          <button
            type="button"
            className={`seg-btn ${mode === 'english' ? 'seg-btn-active' : ''}`}
            onClick={() => {
              setMode('english');
              setPhase('ready');
              setWords([]);
            }}
          >
            English Words
          </button>
          <button
            type="button"
            className={`seg-btn ${mode === 'odia' ? 'seg-btn-active' : ''}`}
            onClick={() => {
              setMode('odia');
              setPhase('ready');
              setWords([]);
            }}
          >
            Odia Phonetic Words
          </button>
        </div>

        <div className="segmented-control" role="group" aria-label="Difficulty">
          {Object.entries(DIFFICULTIES).map(([key, item]) => (
            <button
              key={key}
              type="button"
              className={`seg-btn ${difficulty === key ? 'seg-btn-active' : ''}`}
              onClick={() => setDifficulty(key)}
            >
              {item.label}
            </button>
          ))}
        </div>
      </div>

      <div className="stats-bar-grid">
        <div className="stat-pill stat-pill-highlight">
          <span>Score</span>
          <strong>{score}</strong>
        </div>
        <div className="stat-pill">
          <span>Combo</span>
          <strong>{combo}x</strong>
        </div>
        <div className="stat-pill">
          <span>Level</span>
          <strong>{level}</strong>
        </div>
        <div className="stat-pill">
          <span>Cleared</span>
          <strong>{wordsCleared}</strong>
        </div>
        <div className="stat-pill">
          <span>Lives</span>
          <strong className="hearts-display">{'♥'.repeat(lives) || '0'}</strong>
        </div>
      </div>

      <section className="game-arena-card">
        <div className="game-arena-stage">
          {burstText && phase === 'playing' && (
            <div key={score} className="game-burst-pill">
              {burstText}
            </div>
          )}

          {words.map((w) => {
            const lowerTyped = typedWord.trim().toLowerCase();
            const isMatchingPrefix =
              lowerTyped.length > 0 && w.prompt.toLowerCase().startsWith(lowerTyped);

            return (
              <div
                key={w.id}
                className={`falling-word-chip ${isMatchingPrefix ? 'falling-word-targeted' : ''}`}
                style={{ left: `${w.x}%`, top: `${w.y}%` }}
              >
                {w.odia && <span className="falling-word-odia">{w.odia}</span>}
                <span className="falling-word-prompt">
                  {isMatchingPrefix ? (
                    <>
                      <mark>{w.prompt.slice(0, lowerTyped.length)}</mark>
                      {w.prompt.slice(lowerTyped.length)}
                    </>
                  ) : (
                    w.prompt
                  )}
                </span>
              </div>
            );
          })}

          {phase !== 'playing' && (
            <div className="game-overlay">
              {phase === 'ready' && (
                <>
                  <h2>Ready to Play Word Blitz?</h2>
                  <p>
                    Mode: <strong>{mode === 'english' ? 'English' : 'Odia Phonetic'}</strong> ·
                    Difficulty: <strong>{DIFFICULTIES[difficulty].label}</strong>
                  </p>
                  <button type="button" className="btn-primary-glow" onClick={startGame}>
                    Start Game ▶
                  </button>
                </>
              )}

              {phase === 'paused' && (
                <>
                  <h2>Game Paused</h2>
                  <button
                    type="button"
                    className="btn-primary-glow"
                    onClick={() => {
                      setPhase('playing');
                      requestAnimationFrame(() => inputRef.current?.focus());
                    }}
                  >
                    Resume ▶
                  </button>
                </>
              )}

              {phase === 'gameover' && (
                <>
                  <h2>Game Over!</h2>
                  <p>
                    Final Score: <strong>{score}</strong> · Words Cleared:{' '}
                    <strong>{wordsCleared}</strong>
                  </p>
                  <button type="button" className="btn-primary-glow" onClick={startGame}>
                    Play Again ↻
                  </button>
                </>
              )}
            </div>
          )}
        </div>

        <div className="game-input-bar">
          <input
            ref={inputRef}
            type="text"
            className="game-word-input"
            value={typedWord}
            onChange={handleInputChange}
            disabled={phase !== 'playing'}
            placeholder={
              phase === 'playing'
                ? 'Type any falling word here...'
                : 'Press Start Game to play'
            }
            autoComplete="off"
            spellCheck={false}
          />
          {phase === 'playing' && (
            <button
              type="button"
              className="mf-secondary-btn"
              onClick={() => setPhase('paused')}
            >
              Pause ❚❚
            </button>
          )}
        </div>
      </section>
    </div>
  );
}
