const NAV_LINKS = [
  { id: 'home',       icon: '🏠', label: 'Home' },
  { id: 'odia',       icon: 'ଅ',  label: 'Odia Typing' },
  { id: 'english',    icon: '⌨️', label: 'English Typing' },
  { id: 'speed-test', icon: '⚡', label: 'Speed Test' },
  { id: 'game',       icon: '🎮', label: 'Typing Game' },
  { id: 'contact',    icon: '✉️', label: 'Contact' },
];

const FEATURES = [
  { icon: '📚', text: '6,400+ Odia Phonetic Words' },
  { icon: '⌨️', text: 'Virtual Odia Keyboard (S / M / L)' },
  { icon: '🕐', text: 'Live WPM Speed Test' },
  { icon: '🎮', text: 'Word Blitz Typing Game' },
  { icon: '🌐', text: 'Unicode & Phonetic Support' },
  { icon: '📱', text: 'Mobile-Friendly Design' },
];

export default function Footer({ onNavigate }) {
  return (
    <footer className="ft-shell">
      {/* Wave divider */}
      <div className="ft-wave" aria-hidden="true">
        <svg viewBox="0 0 1440 56" preserveAspectRatio="none" xmlns="http://www.w3.org/2000/svg">
          <path
            d="M0,32 C240,56 480,8 720,32 C960,56 1200,8 1440,32 L1440,56 L0,56 Z"
            fill="#0a3d2b"
          />
        </svg>
      </div>

      {/* Main content */}
      <div className="ft-body">
        <div className="ft-grid">

          {/* Brand column */}
          <div className="ft-col ft-col-brand">
            <div className="ft-brand-row">
              <span className="ft-badge">ଅ</span>
              <div>
                <p className="ft-brand-odia">ଓଡ଼ିଆ-Typing ବଢ଼ିଆ</p>
                <p className="ft-brand-sub">Odia &amp; English Typing Studio</p>
              </div>
            </div>
            <p className="ft-desc">
              A modern bilingual typing suite — practice Odia Unicode phonetic typing,
              sharpen your English speed, challenge yourself in speed tests, and play
              interactive word games. Free forever. No sign-up required.
            </p>
            <div className="ft-contact-block">
              <span className="ft-contact-label">Get in touch</span>
              <a href="mailto:edlaswagat@gmail.com" className="ft-email-pill">
                <span className="ft-email-icon">✉</span>
                edlaswagat@gmail.com
              </a>
            </div>
          </div>

          {/* Navigation column */}
          <div className="ft-col">
            <h4 className="ft-col-heading">
              <span className="ft-heading-line" />
              Pages
            </h4>
            <ul className="ft-nav-list">
              {NAV_LINKS.map((link) => (
                <li key={link.id}>
                  <button
                    type="button"
                    className="ft-nav-btn"
                    onClick={() => onNavigate(link.id)}
                  >
                    <span className="ft-nav-icon">{link.icon}</span>
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Features column */}
          <div className="ft-col">
            <h4 className="ft-col-heading">
              <span className="ft-heading-line" />
              Features
            </h4>
            <ul className="ft-feat-list">
              {FEATURES.map((f) => (
                <li key={f.text} className="ft-feat-item">
                  <span className="ft-feat-icon">{f.icon}</span>
                  {f.text}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* Copyright bar */}
      <div className="ft-bottom">
        <div className="ft-bottom-inner">
          <span className="ft-copy">
            © {new Date().getFullYear()} ଓଡ଼ିଆ-ଭାରି ବଢ଼ିଆ &nbsp;·&nbsp; Crafted with ♥ by{' '}
            <strong>Swagat Kumar Edla</strong>
          </span>
          <div className="ft-bottom-links">
            {NAV_LINKS.slice(0, 4).map((link) => (
              <button
                key={link.id}
                type="button"
                className="ft-bottom-btn"
                onClick={() => onNavigate(link.id)}
              >
                {link.label}
              </button>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
