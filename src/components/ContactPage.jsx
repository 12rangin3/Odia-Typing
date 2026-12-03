import { useState } from 'react';

const TARGET_EMAIL = 'edlaswagat@gmail.com';

const PROJECT_PILLARS = [
  {
    icon: '🔤',
    title: 'Odia Phonetic Accuracy',
    desc: 'Powered by 6,400+ curated phonetic mappings and real-time Unicode conversion for effortless Odia writing.',
  },
  {
    icon: '⌨️',
    title: 'Accessible Virtual Keyboard',
    desc: 'Draggable, resizable (S/M/L) on-screen Odia keyboard designed so beginners and pros never lose sight of output.',
  },
  {
    icon: '⚡',
    title: 'Speed & Skill Growth',
    desc: 'Timed WPM speed tests, English practice studio, and Word Blitz arcade built to make daily practice fun.',
  },
];

const TEAM_HIGHLIGHTS = [
  { label: '5 Builders', sub: 'Collaborative Team' },
  { label: '6,400+ Words', sub: 'Odia Dictionary' },
  { label: '5 Modules', sub: 'Typing & Arcade' },
  { label: 'Odisha, India', sub: 'Made With Pride' },
];

export default function ContactPage() {
  const [form, setForm] = useState({
    name: '',
    email: '',
    topic: 'General Feedback',
    message: '',
  });
  const [error, setError] = useState('');
  const [sending, setSending] = useState(false);
  const [submitted, setSubmitted] = useState(null);
  const [mailtoFallback, setMailtoFallback] = useState('');

  const buildMailtoUrl = (data) => {
    const subject = encodeURIComponent(
      `[Odia Typing Studio] ${data.topic} - from ${data.name.trim()}`,
    );
    const body = encodeURIComponent(
      `Name: ${data.name.trim()}\nEmail: ${data.email.trim()}\nTopic: ${data.topic}\n\nMessage:\n${data.message.trim()}`,
    );
    return `mailto:${TARGET_EMAIL}?subject=${subject}&body=${body}`;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.name.trim() || !form.email.trim() || !form.message.trim()) {
      setError('Please fill in your name, email, and message.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      setError('Please enter a valid email address.');
      return;
    }

    setError('');
    setSubmitted(null);
    setMailtoFallback('');
    setSending(true);

    const snapshot = { ...form };

    try {
      const response = await fetch(`https://formsubmit.co/ajax/${TARGET_EMAIL}`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          name: snapshot.name.trim(),
          email: snapshot.email.trim(),
          topic: snapshot.topic,
          message: snapshot.message.trim(),
          _subject: `[Odia Typing Studio] ${snapshot.topic} - from ${snapshot.name.trim()}`,
          _replyto: snapshot.email.trim(),
          _template: 'table',
          _captcha: 'false',
        }),
      });

      const result = await response.json().catch(() => ({}));
      if (!response.ok || result.success === false || result.success === 'false') {
        throw new Error(result.message || 'Direct email service unavailable.');
      }

      setSubmitted({
        name: snapshot.name.trim(),
        topic: snapshot.topic,
        sentAt: new Date().toLocaleTimeString(),
      });
      setForm({ name: '', email: '', topic: 'General Feedback', message: '' });
    } catch {
      setMailtoFallback(buildMailtoUrl(snapshot));
      setError(
        `Could not send automatically right now. Click "Open Email App" below to send your message directly to ${TARGET_EMAIL}.`,
      );
    } finally {
      setSending(false);
    }
  };

  return (
    <div className="page-container fade-slide-in">
      {/* Intro Hero Banner */}
      <section className="contact-hero-card">
        <div className="contact-hero-top">
          <span className="hero-pill">✨ About the Project &amp; Contact Us</span>
          <h1 className="contact-hero-title">
            Built Together for Effortless{' '}
            <span className="hero-highlight">ଓଡ଼ିଆ &amp; English</span> Typing
          </h1>
          <p className="contact-hero-sub">
            <strong>ଓଡ଼ିଆ-ଭାରି ବଢ଼ିଆ (Odia Typing Studio)</strong> was created to give students,
            writers, developers, and everyday users a fast, zero-friction space to type Odia
            Unicode phonetically, master virtual keyboard layouts, benchmark WPM speed, and sharpen
            accuracy through interactive gameplay.
          </p>
        </div>

        <div className="contact-stats-strip">
          {TEAM_HIGHLIGHTS.map((item) => (
            <div key={item.label} className="contact-stat-pill">
              <strong>{item.label}</strong>
              <span>{item.sub}</span>
            </div>
          ))}
        </div>
      </section>

      {/* Brand & Team Showcase Section */}
      <section className="team-showcase-card" aria-label="Studio Emblem & Team">
        <div className="team-logo-col">
          <div className="brand-logo-card">
            <div className="brand-logo-glow" aria-hidden="true" />
            <div className="brand-logo-svg-wrap" aria-hidden="true">
              <svg
                className="brand-logo-svg"
                viewBox="0 0 180 180"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <defs>
                  <linearGradient id="studioKeyBg" x1="18" y1="14" x2="162" y2="166" gradientUnits="userSpaceOnUse">
                    <stop offset="0%" stopColor="#10b981" />
                    <stop offset="52%" stopColor="#0d9488" />
                    <stop offset="100%" stopColor="#4f46e5" />
                  </linearGradient>
                  <linearGradient id="studioKeyInner" x1="28" y1="22" x2="152" y2="150" gradientUnits="userSpaceOnUse">
                    <stop offset="0%" stopColor="#064e3b" />
                    <stop offset="100%" stopColor="#1e1b4b" />
                  </linearGradient>
                  <linearGradient id="studioAccentGold" x1="40" y1="40" x2="140" y2="140" gradientUnits="userSpaceOnUse">
                    <stop offset="0%" stopColor="#a7f3d0" />
                    <stop offset="55%" stopColor="#ffffff" />
                    <stop offset="100%" stopColor="#fde68a" />
                  </linearGradient>
                </defs>

                {/* Outer soft ring */}
                <circle cx="90" cy="90" r="82" stroke="rgba(167, 243, 208, 0.25)" strokeWidth="2" strokeDasharray="6 6" />

                {/* 3D Keycap base */}
                <rect x="24" y="24" width="132" height="132" rx="30" fill="url(#studioKeyBg)" />
                {/* Keycap inner surface */}
                <rect x="33" y="30" width="114" height="112" rx="22" fill="url(#studioKeyInner)" stroke="rgba(255,255,255,0.28)" strokeWidth="1.5" />

                {/* Top-left English key hint */}
                <rect x="43" y="40" width="32" height="22" rx="6" fill="rgba(255,255,255,0.12)" stroke="rgba(167,243,208,0.4)" strokeWidth="1" />
                <text x="59" y="55" textAnchor="middle" fill="#a7f3d0" fontSize="11.5" fontWeight="800" fontFamily="Inter, sans-serif">
                  A→ଅ
                </text>

                {/* Top-right phonetic pulse dots */}
                <circle cx="122" cy="48" r="3" fill="#34d399" />
                <circle cx="131" cy="48" r="3" fill="#6ee7b7" opacity="0.7" />
                <circle cx="140" cy="48" r="3" fill="#a5b4fc" opacity="0.55" />

                {/* Centerpiece Odia character */}
                <text
                  x="90"
                  y="113"
                  textAnchor="middle"
                  fill="url(#studioAccentGold)"
                  fontSize="66"
                  fontWeight="800"
                  fontFamily="'Anek Odia', 'Noto Sans Oriya', sans-serif"
                >
                  ଅ
                </text>

                {/* Bottom typing bar indicator */}
                <rect x="64" y="127" width="52" height="5" rx="2.5" fill="#34d399" opacity="0.85" />
              </svg>
            </div>

            <div className="brand-logo-wordmark">
              <span className="brand-logo-odia">ଓଡ଼ିଆ-ଭାରି ବଢ଼ିଆ</span>
              <span className="brand-logo-eng">Odia &amp; English Typing Studio</span>
            </div>

            <div className="brand-logo-chips">
              <span>🔤 Phonetic</span>
              <span>⌨️ Virtual Keys</span>
              <span>⚡ Speed &amp; Game</span>
            </div>

            <div className="brand-logo-footer">
              <span className="team-photo-badge">✨ Studio Emblem</span>
              <span className="team-photo-loc">Odisha, India</span>
            </div>
          </div>
        </div>

        <div className="team-story-col">
          <span className="contact-team-tag">🤝 Meet the Creators</span>
          <h2 className="team-story-title">Created All Together, From Idea to Live Studio</h2>
          <p className="team-story-text">
            This project is the result of our team coming together with one shared goal: making
            Odia digital typing intuitive, modern, and freely accessible to everyone. From curating
            thousands of Odia phonetic words and designing a non-intrusive virtual keyboard to
            crafting the English studio, timed speed tests, and Word Blitz game, every feature was
            brainstormed, tested, and refined together.
          </p>
          <p className="team-story-text">
            Led by <strong>Swagat Kumar Edla</strong> alongside our dedicated teammates, we
            continue to improve the platform with new vocabulary, smoother animations, and
            community-driven enhancements.
          </p>

          <div className="team-pillars-list">
            {PROJECT_PILLARS.map((pillar) => (
              <div key={pillar.title} className="team-pillar-item">
                <span className="team-pillar-icon">{pillar.icon}</span>
                <div>
                  <strong>{pillar.title}</strong>
                  <p>{pillar.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Info & Direct Feedback Form */}
      <div className="contact-grid">
        <section className="contact-info-panel">
          <div className="contact-info-card">
            <span className="contact-tag">💬 Connect With Us</span>
            <h3>Have Feedback or New Odia Words?</h3>
            <p>
              Whether you want to suggest missing Odia phonetic spellings, propose new speed-test
              paragraphs, report a bug, or collaborate with our team, we would love to hear from
              you.
            </p>
          </div>

          <div className="contact-detail-list">
            <div className="contact-detail-item">
              <span className="contact-icon">✉️</span>
              <div>
                <strong>Direct Team Inbox</strong>
                <p>
                  <a href={`mailto:${TARGET_EMAIL}`} className="contact-email-link">
                    {TARGET_EMAIL}
                  </a>
                </p>
              </div>
            </div>

            <div className="contact-detail-item">
              <span className="contact-icon">📍</span>
              <div>
                <strong>Location</strong>
                <p>Odisha, India · Built for global Odia &amp; English learners</p>
              </div>
            </div>

            <div className="contact-detail-item">
              <span className="contact-icon">⌨️</span>
              <div>
                <strong>Studio Modules</strong>
                <p>Odia Phonetic, Virtual Keyboard, English Studio, Speed Test, Word Blitz</p>
              </div>
            </div>

            <div className="contact-detail-item">
              <span className="contact-icon">🚀</span>
              <div>
                <strong>How You Can Help</strong>
                <p>Share phonetic edge cases, passage ideas, UI suggestions, or bug reports</p>
              </div>
            </div>
          </div>
        </section>

        <section className="mf-section-card contact-form-card">
          <form className="contact-form" onSubmit={handleSubmit} noValidate>
            <div className="contact-form-head">
              <h2>Send a Message</h2>
              <p>
                Your message is delivered directly to <strong>{TARGET_EMAIL}</strong>.
              </p>
            </div>

            {error && (
              <div className="form-alert-error">
                <p style={{ margin: 0 }}>{error}</p>
                {mailtoFallback && (
                  <a href={mailtoFallback} className="mailto-fallback-btn">
                    Open Email App →
                  </a>
                )}
              </div>
            )}

            {submitted && (
              <div className="form-alert-success">
                Thank you, <strong>{submitted.name}</strong>! Your message regarding{' '}
                <em>{submitted.topic}</em> has been sent to <strong>{TARGET_EMAIL}</strong> at{' '}
                {submitted.sentAt}.
                <div className="form-activation-note">
                  First-time setup note: if this is your very first submission, check{' '}
                  <strong>{TARGET_EMAIL}</strong> once to confirm the FormSubmit activation email.
                </div>
              </div>
            )}

            <div className="contact-form-row">
              <label className="form-field">
                <span>Your Name</span>
                <input
                  type="text"
                  placeholder="Enter your name"
                  value={form.name}
                  onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
                />
              </label>

              <label className="form-field">
                <span>Email Address</span>
                <input
                  type="email"
                  placeholder="you@example.com"
                  value={form.email}
                  onChange={(e) => setForm((f) => ({ ...f, email: e.target.value }))}
                />
              </label>
            </div>

            <label className="form-field">
              <span>Topic</span>
              <select
                value={form.topic}
                onChange={(e) => setForm((f) => ({ ...f, topic: e.target.value }))}
              >
                <option value="General Feedback">General Feedback</option>
                <option value="Suggest Odia Word">Suggest Odia Dictionary Word</option>
                <option value="Speed Test & Game">Speed Test &amp; Game Idea</option>
                <option value="Team Collaboration">Team &amp; Collaboration</option>
                <option value="Bug Report">Bug Report</option>
              </select>
            </label>

            <label className="form-field">
              <span>Message</span>
              <textarea
                rows={4}
                placeholder="Write your feedback, suggestion, or message for our team..."
                value={form.message}
                onChange={(e) => setForm((f) => ({ ...f, message: e.target.value }))}
              />
            </label>

            <div className="contact-submit-row">
              <button type="submit" className="btn-primary-glow" disabled={sending}>
                {sending ? 'Sending...' : 'Send Message →'}
              </button>
              <a
                href={buildMailtoUrl({
                  name: form.name || 'Visitor',
                  email: form.email || 'Not provided',
                  topic: form.topic,
                  message: form.message || '',
                })}
                className="mf-secondary-btn contact-mailto-link"
              >
                Use Email App
              </a>
            </div>
          </form>
        </section>
      </div>
    </div>
  );
}
