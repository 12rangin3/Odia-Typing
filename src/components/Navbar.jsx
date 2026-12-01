import { useState } from 'react';

const NAV_ITEMS = [
  { id: 'home', label: 'Home' },
  { id: 'odia', label: 'Odia Typing' },
  { id: 'english', label: 'English Typing' },
  { id: 'speed-test', label: 'Speed Test' },
  { id: 'game', label: 'Typing Game' },
  { id: 'contact', label: 'Contact' },
];

export default function Navbar({ activePage, onNavigate }) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleSelect = (id) => {
    onNavigate(id);
    setMobileOpen(false);
  };

  return (
    <header className="nav-shell">
      <div className="nav-inner">
        <button
          type="button"
          className="nav-brand"
          onClick={() => handleSelect('home')}
          aria-label="Go to homepage"
        >
          <span className="nav-brand-badge">ଅ</span>
          <div className="nav-brand-text">
            <span className="nav-brand-odia">ଓଡ଼ିଆ-Typing ବଢ଼ିଆ</span>
            <span className="nav-brand-sub">Odia &amp; English Typing Studio</span>
          </div>
        </button>

        <button
          type="button"
          className="nav-mobile-toggle"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-label="Toggle navigation menu"
          aria-expanded={mobileOpen}
        >
          <span className="nav-burger-line" />
          <span className="nav-burger-line" />
          <span className="nav-burger-line" />
        </button>

        <nav className={`nav-links ${mobileOpen ? 'nav-links-open' : ''}`} aria-label="Main navigation">
          {NAV_ITEMS.map((item) => (
            <button
              key={item.id}
              type="button"
              className={`nav-link-btn ${activePage === item.id ? 'nav-link-active' : ''}`}
              onClick={() => handleSelect(item.id)}
            >
              {item.label}
            </button>
          ))}
        </nav>
      </div>
    </header>
  );
}
