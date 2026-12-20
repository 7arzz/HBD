import { useEffect, useState } from 'react';
import { CONFIG } from './config.js';
import ParticleCanvas from './components/ParticleCanvas.jsx';
import ProgressDots from './components/ProgressDots.jsx';
import OpeningSection from './components/OpeningSection.jsx';
import GiftSection from './components/GiftSection.jsx';
import HeartSection from './components/HeartSection.jsx';
import ClosingSection from './components/ClosingSection.jsx';
import LovePage from './components/LovePage.jsx';

const SECTIONS = [
  { id: 'opening', label: 'Opening' },
  { id: 'gift', label: 'Gift' },
  { id: 'heart', label: 'Calendar' },
  { id: 'closing', label: 'Closing' },
];

export default function App() {
  const [view, setView] = useState('main'); // 'main' | 'love'
  const [activeSection, setActiveSection] = useState('opening');

  useEffect(() => {
    if (view === 'main') {
      document.title = `Happy Birthday ${CONFIG.name}`;
    }
  }, [view]);

  const goToSection = (sectionId) => {
    setActiveSection(sectionId);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  if (view === 'love') {
    return (
      <LovePage
        onBack={() => {
          setView('main');
          setActiveSection('heart');
        }}
      />
    );
  }

  return (
    <>
      <ParticleCanvas count={75} />

      <ProgressDots
        sections={SECTIONS}
        activeSection={activeSection}
        onSelect={goToSection}
      />

      <main>
        {activeSection === 'opening' && (
          <OpeningSection onNext={() => goToSection('gift')} />
        )}

        {activeSection === 'gift' && (
          <GiftSection onOpened={() => goToSection('heart')} />
        )}

        {activeSection === 'heart' && (
          <HeartSection
            onOpenLove={() => setView('love')}
            onGoClosing={() => goToSection('closing')}
          />
        )}

        {activeSection === 'closing' && (
          <ClosingSection onRestart={() => goToSection('opening')} />
        )}
      </main>
    </>
  );
}
