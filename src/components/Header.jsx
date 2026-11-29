export default function Header({
  isKeyboardVisible,
  onToggleKeyboard,
  onOpenCustomWords,
  onOpenFaq,
  customWordCount,
}) {
  return (
    <header className="mf-header mf-header-sticky">
      <div className="mf-header-odia-typewriter">
        <span className="mf-header-title">ଓଡ଼ିଆ-ଭାରି Rangin</span>
      </div>

      <nav className="mf-header-right-group" aria-label="Primary actions">
        <button
          type="button"
          className={`mf-header-btn ${isKeyboardVisible ? 'mf-header-btn-active' : ''}`}
          onClick={onToggleKeyboard}
        >
          ଓଡ଼ିଆ KEYBOARD {isKeyboardVisible ? '▲' : '▼'}
        </button>

        <button
          type="button"
          className="mf-header-btn"
          onClick={onOpenCustomWords}
        >
          Custom Words{customWordCount > 0 ? ` (${customWordCount})` : ''}
        </button>

        <button
          type="button"
          className="mf-header-btn"
          onClick={onOpenFaq}
        >
          FAQ / Guide
        </button>
      </nav>
    </header>
  );
}
