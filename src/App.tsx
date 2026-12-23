import React, { useEffect, useState } from 'react';
import { BookOpen, Cpu, Menu, Moon, Search, Sun, X } from 'lucide-react';
import {
  AiSettings,
  DailyVerb,
  DictionaryEntry,
  GrammarParticleItem,
  KanaChar,
  ModuleId,
  ReadingMode,
  SrsCard,
  VocabWord
} from './types/japanese';
import { VOCAB_WORDS } from './data/vocabularyCurriculum';
import {
  loadAiSettings,
  loadCompletedIds,
  loadDarkMode,
  loadReadingMode,
  loadSrsCards,
  markCompletedId,
  removeSrsCard,
  reviewSrsCard,
  saveAiSettings,
  saveDarkMode,
  saveReadingMode,
  upsertSrsCard
} from './services/storage';
import { WebLlmStatus } from './services/tutorService';
import { AiSettingsModal } from './components/AiSettingsModal';
import { NekoBrandMark } from './components/KuroMascot';
import { SearchAndTestModal } from './components/SearchAndTestModal';
import { DialogueView } from './views/DialogueView';
import { KanaView } from './views/KanaView';
import { LearnPathView } from './views/LearnPathView';
import { NumbersView } from './views/NumbersView';
import { ParticlesView } from './views/ParticlesView';
import { QuestionsView } from './views/QuestionsView';
import { ReviewSrsView } from './views/ReviewSrsView';
import { ScratchView } from './views/ScratchView';
import { SentenceCheckerView } from './views/SentenceCheckerView';
import { VerbsView } from './views/VerbsView';
import { VocabularyView } from './views/VocabularyView';

type NavSectionId = ModuleId | 'review';

const TOP_MENU_SECTIONS: Array<{ id: NavSectionId; label: string }> = [
  { id: 'home', label: 'Home' },
  { id: 'kana', label: 'Kana' },
  { id: 'scratch', label: 'Scratch' },
  { id: 'questions', label: 'Questions' },
  { id: 'verbs', label: 'Verbs & Pronouns' },
  { id: 'particles', label: 'Particles' },
  { id: 'vocabulary', label: 'Vocabulary' },
  { id: 'numbers', label: 'Numbers' },
  { id: 'checker', label: 'Checker' },
  { id: 'dialogue', label: 'Dialogue' },
  { id: 'review', label: 'Review' }
];

export const App: React.FC = () => {
  const [activeSection, setActiveSection] = useState<NavSectionId>('home');
  const [dialogueScenarioId, setDialogueScenarioId] = useState<string | undefined>(undefined);

  const [readingMode, setReadingMode] = useState<ReadingMode>(loadReadingMode);
  const [darkMode, setDarkMode] = useState<boolean>(loadDarkMode);
  const [completedIds, setCompletedIds] = useState<string[]>(loadCompletedIds);
  const [srsCards, setSrsCards] = useState<SrsCard[]>(loadSrsCards);
  const [aiSettings, setAiSettings] = useState<AiSettings>(loadAiSettings);
  const [webLlmStatus, setWebLlmStatus] = useState<WebLlmStatus>({
    state: 'idle',
    progress: 0,
    text: ''
  });

  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isAiModalOpen, setIsAiModalOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [toast, setToast] = useState<string | null>(null);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', darkMode ? 'dark' : 'light');
    saveDarkMode(darkMode);
  }, [darkMode]);

  useEffect(() => {
    saveReadingMode(readingMode);
  }, [readingMode]);

  // Global Ctrl+K / Cmd+K shortcut for Search & Test Any Word
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setIsSearchOpen((v) => !v);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const showToast = (msg: string) => {
    setToast(msg);
    setTimeout(() => setToast((curr) => (curr === msg ? null : curr)), 2400);
  };

  const handleComplete = (id: string) => {
    setCompletedIds(markCompletedId(id));
  };

  const handleAddDictToSrs = (entry: DictionaryEntry) => {
    setSrsCards(
      upsertSrsCard({
        id: entry.id,
        frontJapanese: entry.japanese,
        frontRomaji: entry.romaji,
        backEnglish: entry.english,
        exampleJapanese: entry.exampleJapanese,
        exampleEnglish: entry.exampleEnglish,
        category: 'dictionary'
      })
    );
    showToast(`Added "${entry.japanese}" to Daily Review`);
  };

  const handleAddKanaToSrs = (k: KanaChar) => {
    setSrsCards(
      upsertSrsCard({
        id: `kana_${k.script}_${k.symbol}`,
        frontJapanese: k.symbol,
        frontRomaji: k.romaji,
        backEnglish: `${k.romaji} (${k.mnemonic})`,
        exampleJapanese: k.exampleWord,
        exampleEnglish: k.exampleMeaning,
        category: 'kana'
      })
    );
    showToast(`Added "${k.symbol}" to Daily Review`);
  };

  const handleAddVerbToSrs = (v: DailyVerb) => {
    setSrsCards(
      upsertSrsCard({
        id: `verb_${v.id}`,
        frontJapanese: v.conjugation.politePresentHiragana,
        frontRomaji: v.conjugation.politePresentRomaji,
        backEnglish: v.meaning,
        exampleJapanese: v.grammarFormula.exampleHiragana,
        exampleEnglish: v.grammarFormula.exampleEnglish,
        category: 'verb'
      })
    );
    showToast(`Added "${v.hiragana}" to Daily Review`);
  };

  const handleAddParticleToSrs = (p: GrammarParticleItem) => {
    setSrsCards(
      upsertSrsCard({
        id: `part_${p.id}`,
        frontJapanese: p.japanese,
        frontRomaji: p.romaji,
        backEnglish: p.englishGloss,
        exampleJapanese: p.exampleHiragana,
        exampleEnglish: p.exampleEnglish,
        category: 'particle'
      })
    );
    showToast(`Added "${p.japanese}" to Daily Review`);
  };

  const handleAddVocabToSrs = (w: VocabWord) => {
    setSrsCards(
      upsertSrsCard({
        id: `vocab_${w.id}`,
        frontJapanese: w.japanese,
        frontRomaji: w.romaji,
        backEnglish: w.english,
        exampleJapanese: w.exampleJapanese,
        exampleEnglish: w.exampleEnglish,
        category: 'vocab'
      })
    );
    showToast(`Added "${w.japanese}" to Daily Review`);
  };

  const handleSeedStarterDeck = () => {
    let updated = srsCards;
    for (const w of VOCAB_WORDS.slice(0, 10)) {
      updated = upsertSrsCard({
        id: `vocab_${w.id}`,
        frontJapanese: w.japanese,
        frontRomaji: w.romaji,
        backEnglish: w.english,
        exampleJapanese: w.exampleJapanese,
        exampleEnglish: w.exampleEnglish,
        category: 'vocab'
      });
    }
    setSrsCards(updated);
    showToast('Loaded 10 starter cards into Daily Review!');
  };

  const dueCount = srsCards.filter((c) => c.nextReviewAt <= Date.now()).length;

  const openSection = (sec: NavSectionId) => {
    setActiveSection(sec);
    setIsMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const renderContent = () => {
    if (activeSection === 'kana') {
      return (
        <KanaView
          readingMode={readingMode}
          onBack={() => openSection('home')}
          onComplete={() => handleComplete('mod_kana')}
          onAddSrs={handleAddKanaToSrs}
        />
      );
    }
    if (activeSection === 'scratch') {
      return (
        <ScratchView
          readingMode={readingMode}
          aiSettings={aiSettings}
          completedIds={completedIds}
          onBack={() => openSection('home')}
          onCompleteLesson={handleComplete}
        />
      );
    }
    if (activeSection === 'questions') {
      return (
        <QuestionsView
          readingMode={readingMode}
          aiSettings={aiSettings}
          onBack={() => openSection('home')}
          onComplete={() => handleComplete('mod_questions')}
        />
      );
    }
    if (activeSection === 'verbs') {
      return (
        <VerbsView
          readingMode={readingMode}
          aiSettings={aiSettings}
          onBack={() => openSection('home')}
          onComplete={() => handleComplete('mod_verbs')}
          onAddSrs={handleAddVerbToSrs}
          onOpenDialogueScenario={(scenarioId) => {
            setDialogueScenarioId(scenarioId);
            openSection('dialogue');
          }}
        />
      );
    }
    if (activeSection === 'particles') {
      return (
        <ParticlesView
          readingMode={readingMode}
          aiSettings={aiSettings}
          onBack={() => openSection('home')}
          onComplete={() => handleComplete('mod_particles')}
          onAddSrs={handleAddParticleToSrs}
        />
      );
    }
    if (activeSection === 'vocabulary') {
      return (
        <VocabularyView
          readingMode={readingMode}
          aiSettings={aiSettings}
          onBack={() => openSection('home')}
          onComplete={() => handleComplete('mod_vocabulary')}
          onAddSrs={handleAddVocabToSrs}
        />
      );
    }
    if (activeSection === 'numbers') {
      return (
        <NumbersView
          readingMode={readingMode}
          aiSettings={aiSettings}
          onBack={() => openSection('home')}
          onComplete={() => handleComplete('mod_numbers')}
        />
      );
    }
    if (activeSection === 'checker') {
      return (
        <SentenceCheckerView
          readingMode={readingMode}
          aiSettings={aiSettings}
          onBack={() => openSection('home')}
          onComplete={() => handleComplete('mod_checker')}
        />
      );
    }
    if (activeSection === 'dialogue') {
      return (
        <DialogueView
          initialScenarioId={dialogueScenarioId}
          readingMode={readingMode}
          aiSettings={aiSettings}
          onBack={() => openSection('home')}
          onComplete={() => handleComplete('mod_dialogue')}
          onOpenAiSettings={() => setIsAiModalOpen(true)}
        />
      );
    }
    if (activeSection === 'review') {
      return (
        <ReviewSrsView
          cards={srsCards}
          readingMode={readingMode}
          onReview={(id, rating) => setSrsCards(reviewSrsCard(id, rating))}
          onRemove={(id) => setSrsCards(removeSrsCard(id))}
          onSeedStarterDeck={handleSeedStarterDeck}
        />
      );
    }

    return <LearnPathView />;
  };

  return (
    <div className="app-shell">
      <header className="topbar">
        <div className="topbar-inner">
          <button className="brand" onClick={() => openSection('home')}>
            <NekoBrandMark />
            <div>
              <div className="brand-title">Learn Japanese with Kuro</div>
              <div className="brand-sub">黒ねこ · 日本語</div>
            </div>
          </button>

          <div className="topbar-actions">
            <button className="btn btn-primary" onClick={() => setIsSearchOpen(true)}>
              <Search size={14} /> Search
            </button>
            <div className="row topbar-actions-desktop" style={{ gap: 8 }}>
              <button
                className="btn btn-outline"
                onClick={() =>
                  setReadingMode((m) => (m === 'beginner' ? 'kana_only' : 'beginner'))
                }
                title="Toggle Romaji training wheels"
              >
                <BookOpen size={14} />
                {readingMode === 'beginner' ? 'Romaji: ON' : 'Kana Only'}
              </button>
              <button
                className="btn btn-outline"
                onClick={() => setIsAiModalOpen(true)}
                title="Configure Free Local WebGPU AI or Gemini Key"
              >
                <Cpu size={14} />
                {aiSettings.mode === 'offline'
                  ? 'AI: Offline'
                  : aiSettings.mode === 'webllm'
                    ? 'AI: WebGPU'
                    : 'AI: Gemini'}
              </button>
              <button
                className="btn btn-ghost"
                onClick={() => setDarkMode((d) => !d)}
                aria-label="Toggle dark mode"
              >
                {darkMode ? <Sun size={17} /> : <Moon size={17} />}
              </button>
            </div>
            <button
              className="btn btn-outline mobile-menu-btn"
              onClick={() => setIsMobileMenuOpen((v) => !v)}
              aria-label="Toggle navigation menu"
              aria-expanded={isMobileMenuOpen}
            >
              {isMobileMenuOpen ? <X size={18} /> : <Menu size={18} />}
              <span>Menu</span>
            </button>
          </div>
        </div>

        {/* Mobile Burger Drawer */}
        {isMobileMenuOpen && (
          <div className="mobile-drawer" role="navigation" aria-label="Mobile menu">
            <div className="mobile-drawer-grid">
              {TOP_MENU_SECTIONS.map((sec) => (
                <button
                  key={sec.id}
                  className={`menu-link ${activeSection === sec.id ? 'active' : ''}`}
                  onClick={() => openSection(sec.id)}
                >
                  <span>{sec.label}</span>
                  {sec.id === 'review' && dueCount > 0 && (
                    <span
                      style={{
                        fontSize: 10,
                        fontWeight: 800,
                        padding: '1px 6px',
                        borderRadius: 999,
                        background:
                          activeSection === 'review'
                            ? 'rgba(255,255,255,0.28)'
                            : 'var(--secondary-container)',
                        color:
                          activeSection === 'review' ? '#fff' : 'var(--on-secondary-container)'
                      }}
                    >
                      {dueCount}
                    </span>
                  )}
                </button>
              ))}
            </div>

            <div className="row" style={{ paddingTop: 6, borderTop: '1.5px solid var(--border-soft)' }}>
              <button
                className="btn btn-outline"
                style={{ flex: 1 }}
                onClick={() =>
                  setReadingMode((m) => (m === 'beginner' ? 'kana_only' : 'beginner'))
                }
              >
                <BookOpen size={14} />
                {readingMode === 'beginner' ? 'Romaji: ON' : 'Kana Only'}
              </button>
              <button
                className="btn btn-outline"
                style={{ flex: 1 }}
                onClick={() => {
                  setIsMobileMenuOpen(false);
                  setIsAiModalOpen(true);
                }}
              >
                <Cpu size={14} />
                {aiSettings.mode === 'offline'
                  ? 'AI: Offline'
                  : aiSettings.mode === 'webllm'
                    ? 'AI: WebGPU'
                    : 'AI: Gemini'}
              </button>
              <button
                className="btn btn-outline"
                onClick={() => setDarkMode((d) => !d)}
                aria-label="Toggle dark mode"
              >
                {darkMode ? <Sun size={16} /> : <Moon size={16} />}
              </button>
            </div>
          </div>
        )}

        {/* Full Top Section Menu Bar */}
        <nav className="section-menubar" aria-label="All learning sections">
          <div className="section-menubar-inner">
            {TOP_MENU_SECTIONS.map((sec) => (
              <button
                key={sec.id}
                className={`menu-link ${activeSection === sec.id ? 'active' : ''}`}
                onClick={() => openSection(sec.id)}
              >
                <span>{sec.label}</span>
                {sec.id === 'review' && dueCount > 0 && (
                  <span
                    style={{
                      fontSize: 10,
                      fontWeight: 800,
                      padding: '1px 6px',
                      borderRadius: 999,
                      background:
                        activeSection === 'review' ? 'rgba(255,255,255,0.28)' : 'var(--secondary-container)',
                      color:
                        activeSection === 'review' ? '#fff' : 'var(--on-secondary-container)'
                    }}
                  >
                    {dueCount}
                  </span>
                )}
              </button>
            ))}
          </div>
        </nav>
      </header>

      <main className="main-content">{renderContent()}</main>

      <SearchAndTestModal
        isOpen={isSearchOpen}
        onClose={() => setIsSearchOpen(false)}
        readingMode={readingMode}
        aiSettings={aiSettings}
        srsCards={srsCards}
        onAddSrs={handleAddDictToSrs}
        onOpenAiSettings={() => {
          setIsSearchOpen(false);
          setIsAiModalOpen(true);
        }}
      />

      <AiSettingsModal
        isOpen={isAiModalOpen}
        onClose={() => setIsAiModalOpen(false)}
        settings={aiSettings}
        onUpdateSettings={(next) => {
          setAiSettings(next);
          saveAiSettings(next);
        }}
        webLlmStatus={webLlmStatus}
        onWebLlmStatus={setWebLlmStatus}
      />

      {toast && (
        <div
          style={{
            position: 'fixed',
            bottom: 20,
            right: 20,
            zIndex: 200,
            background: 'var(--primary)',
            color: '#fff',
            padding: '10px 16px',
            borderRadius: 999,
            border: '2px solid var(--ink)',
            fontSize: 13,
            fontWeight: 700,
            boxShadow: '0 4px 0 var(--ink)'
          }}
        >
          {toast}
        </div>
      )}
    </div>
  );
};
