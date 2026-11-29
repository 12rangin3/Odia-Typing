export default function FaqModal({ visible, onClose, onTryExample }) {
  if (!visible) return null;

  const examples = [
    { label: 'କନ୍ଧମାଳ (Phonetic)', input: 'kandhamal' },
    { label: 'କନ୍ଧମାଳ (Virtual)', input: 'knfDmal' },
    { label: 'ନମସ୍କାର ଓଡ଼ିଶା', input: 'namaskar odisha' },
    { label: 'କୃଷ୍ଣ', input: 'krushna' },
    { label: 'ସଂଖ୍ୟା (Numbers)', input: '2026.' },
  ];

  return (
    <div className="mf-modal-backdrop" onClick={onClose} role="dialog" aria-modal="true" aria-label="Odia Typing Guide">
      <div className="mf-modal-card" onClick={(e) => e.stopPropagation()}>
        <div className="mf-modal-header">
          <h2>Odia Typing Guide &amp; FAQ</h2>
          <button type="button" className="mf-modal-close" onClick={onClose} aria-label="Close">
            ×
          </button>
        </div>

        <div className="mf-modal-body">
          <section className="mf-guide-section">
            <h3>1. Phonetic Typing (English Words)</h3>
            <p>
              Type common Odia words as they sound in English (over 6,400 built-in words):
              e.g., <code>kandhamal</code> → <strong>କନ୍ଧମାଳ</strong>, <code>dhenkanal</code> → <strong>ଢେଙ୍କାନାଳ</strong>,{' '}
              <code>prarthana</code> → <strong>ପ୍ରାର୍ଥନା</strong>.
            </p>
          </section>

          <section className="mf-guide-section">
            <h3>2. Virtual Keyboard / Conjunct Mode</h3>
            <p>
              Combine consonants and matras directly using case-sensitive keys. Press{' '}
              <code>f</code> (the glowing key) for Halant (<code>୍</code>) to form conjunct letters (ଯୁକ୍ତାକ୍ଷର):
            </p>
            <ul>
              <li><code>k + n + f + D + m + a + l</code> → <strong>କନ୍ଧମାଳ</strong></li>
              <li><code>A</code> = ଆ, <code>a</code> = ା, <code>i</code> = ି, <code>ii</code> = ୀ, <code>u</code> = ୁ, <code>uu</code> = ୂ, <code>e</code> = େ, <code>q</code> = ୋ</li>
              <li><code>S</code> = ଶ, <code>s</code> = ସ, <code>N</code> = ଣ, <code>n</code> = ନ, <code>D</code> = ଧ, <code>d</code> = ଦ, <code>X</code> = କ୍ଷ</li>
              <li><code>0-9</code> → <strong>୦-୯</strong>, <code>.</code> → <strong>।</strong>, <code>..</code> → <strong>॥</strong></li>
            </ul>
          </section>

          <section className="mf-guide-section">
            <h3>3. Try Quick Examples</h3>
            <div className="mf-example-chips">
              {examples.map((ex) => (
                <button
                  key={ex.input}
                  type="button"
                  className="mf-example-chip"
                  onClick={() => {
                    onTryExample?.(ex.input);
                    onClose();
                  }}
                >
                  {ex.label}: <code>{ex.input}</code>
                </button>
              ))}
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
