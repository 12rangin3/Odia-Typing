import { useEffect, useMemo, useState } from 'react';
import BackgroundLetters from './components/BackgroundLetters';
import ContactPage from './components/ContactPage';
import CustomWordsModal from './components/CustomWordsModal';
import EnglishTypingPage from './components/EnglishTypingPage';
import Footer from './components/Footer';
import HomePage from './components/HomePage';
import Navbar from './components/Navbar';
import OdiaTypingPage from './components/OdiaTypingPage';
import SpeedTestPage from './components/SpeedTestPage';
import TypingGamePage from './components/TypingGamePage';
import { SPECIAL_WORDS } from './data/specialWords';
import { buildDictionaryIndex } from './utils/transliterate';
import './App.css';

const STORAGE_KEY = 'odia-typing-custom-words';

function loadCustomWords() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    const parsed = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export default function App() {
  const [activePage, setActivePage] = useState('home');
  const [isKeyboardVisible, setIsKeyboardVisible] = useState(false);
  const [isCustomWordsVisible, setIsCustomWordsVisible] = useState(false);
  const [customWords, setCustomWords] = useState(loadCustomWords);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(customWords));
    } catch {
      // Ignore storage quota errors
    }
  }, [customWords]);

  const dictIndex = useMemo(
    () => buildDictionaryIndex([...customWords, ...SPECIAL_WORDS]),
    [customWords],
  );

  const handleNavigate = (pageId) => {
    setActivePage(pageId);
    if (pageId !== 'odia') {
      setIsKeyboardVisible(false);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div
      className={`mf-root ${
        activePage === 'odia' && isKeyboardVisible ? 'mf-root-keyboard-open' : ''
      }`}
    >
      <BackgroundLetters />

      <Navbar activePage={activePage} onNavigate={handleNavigate} />

      <main className="mf-main-shell">
        {activePage === 'home' && <HomePage onNavigate={handleNavigate} />}

        {activePage === 'odia' && (
          <OdiaTypingPage
            dictIndex={dictIndex}
            customWordCount={customWords.length}
            onOpenCustomWords={() => setIsCustomWordsVisible(true)}
            isKeyboardVisible={isKeyboardVisible}
            setIsKeyboardVisible={setIsKeyboardVisible}
          />
        )}

        {activePage === 'english' && <EnglishTypingPage />}

        {activePage === 'speed-test' && <SpeedTestPage dictIndex={dictIndex} />}

        {activePage === 'game' && <TypingGamePage />}

        {activePage === 'contact' && <ContactPage />}
      </main>

      <CustomWordsModal
        visible={isCustomWordsVisible}
        onClose={() => setIsCustomWordsVisible(false)}
        customWords={customWords}
        onAddWord={(entry) => setCustomWords((prev) => [entry, ...prev])}
        onRemoveWord={(idx) =>
          setCustomWords((prev) => prev.filter((_, i) => i !== idx))
        }
      />

      <Footer onNavigate={handleNavigate} />
    </div>
  );
}
