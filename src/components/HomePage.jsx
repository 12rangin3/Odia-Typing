export default function HomePage({ onNavigate }) {
  const features = [
    {
      id: 'odia',
      badge: 'ଓଡ଼ିଆ Unicode',
      title: 'Odia Phonetic & Virtual Typing',
      description:
        'Type Odia effortlessly using over 6,400 built-in phonetic words or switch seamlessly to the resizable QWERTY Odia Virtual Keyboard.',
      action: 'Start Odia Typing',
      accent: 'emerald',
    },
    {
      id: 'english',
      badge: 'English Studio',
      title: 'English Typing & Text Workspace',
      description:
        'Clean distraction-free English editor with live WPM tracking, word/sentence counts, quick case formatting, and instant export.',
      action: 'Open English Editor',
      accent: 'teal',
    },
    {
      id: 'speed-test',
      badge: 'WPM & Accuracy',
      title: 'Typing Speed Test',
      description:
        'Challenge yourself with 30s, 60s, or 120s timed tests in both English and Odia phonetic modes with live character feedback and personal bests.',
      action: 'Take Speed Test',
      accent: 'indigo',
    },
    {
      id: 'game',
      badge: 'Arcade Mode',
      title: 'Word Blitz Typing Game',
      description:
        'Sharpen your reflexes! Catch falling English or Odia words before they hit the bottom, build combo streaks, and climb levels.',
      action: 'Play Typing Game',
      accent: 'amber',
    },
  ];

  const tips = [
    {
      step: '01',
      title: 'Phonetic Mode',
      detail: 'Type "kandhamal" or "namaskar" in English and watch it convert instantly to ଓଡ଼ିଆ Unicode.',
    },
    {
      step: '02',
      title: 'Conjuncts with Halant (f)',
      detail: 'Press lowercase "f" between consonants (e.g., k+nfD+m+a+l → କନ୍ଧମାଳ) for clean ଯୁକ୍ତାକ୍ଷର.',
    },
    {
      step: '03',
      title: 'Track & Level Up',
      detail: 'Measure your WPM in Speed Test and practice muscle memory daily inside Word Blitz.',
    },
  ];

  return (
    <div className="page-container fade-slide-in">
      <section className="hero-card">
        <div className="hero-pill">✨ Bilingual Typing Suite · Odia &amp; English</div>
        <h1 className="hero-heading">
          Master <span className="hero-highlight">ଓଡ଼ିଆ</span> &amp; English Typing in One Place
        </h1>
        <p className="hero-subtext">
          A modern, fast, and interactive typing studio designed for writing Unicode Odia,
          practicing clean English, testing your WPM speed, and playing arcade typing games.
        </p>

        <div className="hero-cta-row">
          <button
            type="button"
            className="btn-primary-glow"
            onClick={() => onNavigate('odia')}
          >
            Start Odia Typing →
          </button>
          <button
            type="button"
            className="btn-secondary-glass"
            onClick={() => onNavigate('speed-test')}
          >
            Test Your Speed
          </button>
          <button
            type="button"
            className="btn-secondary-glass"
            onClick={() => onNavigate('game')}
          >
            Play Word Blitz
          </button>
        </div>

        <div className="hero-metrics">
          <div className="metric-box">
            <strong>6,400+</strong>
            <span>Odia Phonetic Words</span>
          </div>
          <div className="metric-box">
            <strong>Dual Mode</strong>
            <span>Phonetic + Virtual Keys</span>
          </div>
          <div className="metric-box">
            <strong>2 Languages</strong>
            <span>Odia &amp; English Practice</span>
          </div>
          <div className="metric-box">
            <strong>100% Local</strong>
            <span>Instant &amp; Private</span>
          </div>
        </div>
      </section>

      <section className="home-section">
        <div className="section-head">
          <h2>Explore Tools &amp; Practice Modes</h2>
          <p>Choose a workspace or jump right into speed training and games.</p>
        </div>
        <div className="feature-grid">
          {features.map((item) => (
            <article key={item.id} className={`feature-card feature-${item.accent}`}>
              <span className="feature-badge">{item.badge}</span>
              <h3>{item.title}</h3>
              <p>{item.description}</p>
              <button
                type="button"
                className="feature-action-btn"
                onClick={() => onNavigate(item.id)}
              >
                {item.action} →
              </button>
            </article>
          ))}
        </div>
      </section>

      <section className="home-section info-banner-card">
        <div className="section-head">
          <h2>Quick Guide &amp; Project Information</h2>
          <p>Everything you need to start typing faster with confidence.</p>
        </div>
        <div className="tips-grid">
          {tips.map((tip) => (
            <div key={tip.step} className="tip-card">
              <span className="tip-step">{tip.step}</span>
              <h4>{tip.title}</h4>
              <p>{tip.detail}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
