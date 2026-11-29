import { useState } from 'react';

const TARGET_EMAIL = 'edlaswagat@gmail.com';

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
      <div className="workspace-toolbar">
        <div>
          <h1 className="page-title">Contact &amp; Project Info</h1>
          <p className="page-subtitle">
            Send suggestions for Odia words, speed test passages, or feedback directly to{' '}
            <strong>{TARGET_EMAIL}</strong>.
          </p>
        </div>
      </div>

      <div className="contact-grid">
        <section className="contact-info-panel">
          <div className="contact-info-card">
            <span className="contact-tag">About This Project</span>
            <h3>ଓଡ଼ିଆ-ଭାରି ବଢ଼ିଆ Typing Studio</h3>
            <p>
              Built with React and Vite to make Odia Unicode typing, English typing practice,
              speed benchmarking, and keyboard mastery fast, accessible, and enjoyable on every device.
            </p>
          </div>

          <div className="contact-detail-list">
            <div className="contact-detail-item">
              <span className="contact-icon">📍</span>
              <div>
                <strong>Location</strong>
                <p>Odisha, India</p>
              </div>
            </div>
            <div className="contact-detail-item">
              <span className="contact-icon">✉️</span>
              <div>
                <strong>Direct Email</strong>
                <p>
                  <a href={`mailto:${TARGET_EMAIL}`} className="contact-email-link">
                    {TARGET_EMAIL}
                  </a>
                </p>
              </div>
            </div>
            <div className="contact-detail-item">
              <span className="contact-icon">⌨️</span>
              <div>
                <strong>Supported Modes</strong>
                <p>Odia Phonetic, Virtual Keyboard, English Studio, Speed Test, Word Blitz</p>
              </div>
            </div>
          </div>
        </section>

        <section className="mf-section-card contact-form-card">
          <form className="contact-form" onSubmit={handleSubmit} noValidate>
            <h2>Send a Message</h2>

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

            <label className="form-field">
              <span>Topic</span>
              <select
                value={form.topic}
                onChange={(e) => setForm((f) => ({ ...f, topic: e.target.value }))}
              >
                <option value="General Feedback">General Feedback</option>
                <option value="Suggest Odia Word">Suggest Odia Dictionary Word</option>
                <option value="Speed Test & Game">Speed Test &amp; Game Idea</option>
                <option value="Bug Report">Bug Report</option>
              </select>
            </label>

            <label className="form-field">
              <span>Message</span>
              <textarea
                rows={4}
                placeholder="Write your feedback or suggestion..."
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
