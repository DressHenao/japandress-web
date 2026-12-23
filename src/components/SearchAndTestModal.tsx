import React, { useState } from 'react';
import {
  BookmarkCheck,
  BookmarkPlus,
  CheckCircle2,
  PenTool,
  Search,
  Send,
  Sparkles,
  Volume2,
  X
} from 'lucide-react';
import { AiSettings, DictionaryEntry, ReadingMode, SentenceCheckResult, SrsCard } from '../types/japanese';
import { DICTIONARY_ENTRIES, searchDictionary } from '../data/dictionaryData';
import { speakJapanese } from '../services/speechService';
import { checkSentenceWithAi, lookupWordWithAi } from '../services/tutorService';
import { DrawingCanvas } from './DrawingCanvas';
import { PronunciationCard } from './PronunciationCard';

interface SearchAndTestModalProps {
  isOpen: boolean;
  onClose: () => void;
  readingMode: ReadingMode;
  aiSettings: AiSettings;
  srsCards: SrsCard[];
  onAddSrs: (entry: DictionaryEntry) => void;
  onOpenAiSettings: () => void;
}

export const SearchAndTestModal: React.FC<SearchAndTestModalProps> = ({
  isOpen,
  onClose,
  readingMode,
  aiSettings,
  srsCards,
  onAddSrs,
  onOpenAiSettings
}) => {
  const [query, setQuery] = useState('');
  const [customEntries, setCustomEntries] = useState<DictionaryEntry[]>([]);
  const [selected, setSelected] = useState<DictionaryEntry | null>(null);
  const [labTab, setLabTab] = useState<'speak' | 'write' | 'sentence'>('speak');
  const [isSearchingAi, setIsSearchingAi] = useState(false);
  const [aiError, setAiError] = useState<string | null>(null);

  // Sentence testing state
  const [testSentence, setTestSentence] = useState('');
  const [isChecking, setIsChecking] = useState(false);
  const [checkResult, setCheckResult] = useState<SentenceCheckResult | null>(null);

  if (!isOpen) return null;

  const pool = [...customEntries, ...DICTIONARY_ENTRIES];
  const results = searchDictionary(query, pool).slice(0, 20);

  const handleAiDefine = async () => {
    if (!query.trim() || isSearchingAi) return;
    setIsSearchingAi(true);
    setAiError(null);
    try {
      const entry = await lookupWordWithAi(aiSettings, query.trim());
      setCustomEntries((prev) => [entry, ...prev]);
      setSelected(entry);
      setCheckResult(null);
      setTestSentence('');
    } catch (err) {
      setAiError(err instanceof Error ? err.message : 'AI lookup failed.');
    } finally {
      setIsSearchingAi(false);
    }
  };

  const handleTestSentence = async () => {
    if (!testSentence.trim() || isChecking) return;
    setIsChecking(true);
    try {
      const res = await checkSentenceWithAi(aiSettings, testSentence, 'CHECK_SENTENCE');
      setCheckResult(res);
    } finally {
      setIsChecking(false);
    }
  };

  const isSaved = selected ? srsCards.some((c) => c.id === selected.id) : false;

  const quickPrompts = selected
    ? [
        { label: 'Statement', starter: `これ は ${selected.japanese} です` },
        { label: 'Yes/No (Do/Is?)', starter: `${selected.japanese} が あります か？` },
        { label: 'WH-Question', starter: `${selected.japanese} は どこ です か？` }
      ]
    : [];

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal-panel stack" onClick={(e) => e.stopPropagation()}>
        <div className="row-between">
          <div>
            <div style={{ fontWeight: 800, fontSize: 18 }}>Look Up & Test Any Word</div>
            <div style={{ fontSize: 12, color: 'var(--text-muted)' }}>
              Search English, Romaji, Kana, or Kanji — then speak, write, or test it in a sentence.
            </div>
          </div>
          <button className="btn btn-ghost" onClick={onClose} aria-label="Close">
            <X size={20} />
          </button>
        </div>

        <div className="row">
          <div style={{ position: 'relative', flex: 1, minWidth: 220 }}>
            <Search
              size={16}
              style={{
                position: 'absolute',
                left: 12,
                top: '50%',
                transform: 'translateY(-50%)',
                color: 'var(--text-muted)'
              }}
            />
            <input
              className="input"
              style={{ paddingLeft: 36 }}
              placeholder="Type any word (e.g. cat, coffee, いく, umbrella)…"
              value={query}
              autoFocus
              onChange={(e) => {
                setQuery(e.target.value);
                setAiError(null);
              }}
            />
          </div>
          {query.trim() && (
            <button
              className="btn btn-secondary"
              onClick={handleAiDefine}
              disabled={isSearchingAi}
              title="Define any word with AI"
            >
              <Sparkles size={15} />
              {isSearchingAi ? 'Defining…' : 'Ask AI'}
            </button>
          )}
        </div>

        {aiError && (
          <div className="card-low row-between" style={{ borderColor: 'var(--secondary)' }}>
            <span style={{ fontSize: 13 }}>{aiError}</span>
            <button className="btn btn-outline" onClick={onOpenAiSettings}>
              Open AI Settings
            </button>
          </div>
        )}

        {selected ? (
          <div className="stack">
            <div className="card-low stack-sm">
              <div className="row-between">
                <button className="btn btn-ghost" onClick={() => setSelected(null)}>
                  ← Back to results
                </button>
                <div className="row">
                  <button
                    className="btn btn-outline"
                    onClick={() => speakJapanese(selected.japanese)}
                  >
                    <Volume2 size={15} /> Hear Word
                  </button>
                  <button
                    className={`btn ${isSaved ? 'btn-tertiary' : 'btn-primary'}`}
                    onClick={() => onAddSrs(selected)}
                  >
                    {isSaved ? <BookmarkCheck size={15} /> : <BookmarkPlus size={15} />}
                    {isSaved ? 'In Daily Review' : 'Add to Review'}
                  </button>
                </div>
              </div>

              <div className="row" style={{ alignItems: 'baseline', gap: 12 }}>
                <span className="jp" style={{ fontSize: 30, fontWeight: 800 }}>
                  {selected.japanese}
                </span>
                {selected.kanji && (
                  <span className="jp" style={{ fontSize: 20, color: 'var(--text-muted)' }}>
                    ({selected.kanji})
                  </span>
                )}
                <span className="badge badge-primary">{selected.partOfSpeech}</span>
              </div>

              {readingMode === 'beginner' && (
                <div className="romaji-text" style={{ fontSize: 15 }}>
                  {selected.romaji}
                </div>
              )}
              <div style={{ fontSize: 16, fontWeight: 600 }}>{selected.english}</div>

              {selected.exampleJapanese && (
                <div
                  style={{
                    marginTop: 6,
                    paddingTop: 10,
                    borderTop: '1px solid var(--border)',
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    gap: 10
                  }}
                >
                  <div>
                    <div className="jp" style={{ fontWeight: 600 }}>
                      {selected.exampleJapanese}
                    </div>
                    {readingMode === 'beginner' && (
                      <div style={{ fontSize: 12, color: 'var(--primary)' }}>
                        {selected.exampleRomaji}
                      </div>
                    )}
                    <div style={{ fontSize: 13, color: 'var(--text-muted)' }}>
                      {selected.exampleEnglish}
                    </div>
                  </div>
                  <button
                    className="btn btn-ghost"
                    onClick={() => speakJapanese(selected.exampleJapanese)}
                    title="Hear example sentence"
                  >
                    <Volume2 size={18} />
                  </button>
                </div>
              )}
            </div>

            {/* Test This Word Lab */}
            <div className="stack-sm">
              <div className="row-between">
                <strong style={{ fontSize: 14 }}>Test This Word</strong>
                <div className="nav-tabs">
                  <button
                    className={`nav-tab ${labTab === 'speak' ? 'active' : ''}`}
                    onClick={() => setLabTab('speak')}
                  >
                    Speak
                  </button>
                  <button
                    className={`nav-tab ${labTab === 'write' ? 'active' : ''}`}
                    onClick={() => setLabTab('write')}
                  >
                    <PenTool size={13} /> Write
                  </button>
                  <button
                    className={`nav-tab ${labTab === 'sentence' ? 'active' : ''}`}
                    onClick={() => setLabTab('sentence')}
                  >
                    Use in Sentence
                  </button>
                </div>
              </div>

              {labTab === 'speak' && (
                <PronunciationCard
                  targetJapanese={selected.japanese}
                  targetRomaji={selected.romaji}
                  targetEnglish={selected.english}
                  readingMode={readingMode}
                  title="Pronunciation Check"
                />
              )}

              {labTab === 'write' && <DrawingCanvas guideText={selected.japanese} height={180} />}

              {labTab === 'sentence' && (
                <div className="card-low stack-sm">
                  <div style={{ fontSize: 13, color: 'var(--text-muted)' }}>
                    Tap a starter pattern or write your own sentence using{' '}
                    <strong className="jp">{selected.japanese}</strong> (Romaji or Japanese):
                  </div>
                  <div className="row">
                    {quickPrompts.map((p) => (
                      <button
                        key={p.label}
                        className="chip"
                        onClick={() => {
                          setTestSentence(p.starter);
                          setCheckResult(null);
                        }}
                      >
                        {p.label}: <span className="jp">{p.starter}</span>
                      </button>
                    ))}
                  </div>
                  <div className="row">
                    <input
                      className="input"
                      style={{ flex: 1 }}
                      placeholder={`Write a sentence with ${selected.japanese} (${selected.romaji})…`}
                      value={testSentence}
                      onChange={(e) => setTestSentence(e.target.value)}
                      onKeyDown={(e) => e.key === 'Enter' && handleTestSentence()}
                    />
                    <button
                      className="btn btn-primary"
                      onClick={handleTestSentence}
                      disabled={isChecking || !testSentence.trim()}
                    >
                      <Send size={15} /> {isChecking ? 'Checking…' : 'Test'}
                    </button>
                  </div>

                  {checkResult && (
                    <div
                      className="card stack-sm"
                      style={{
                        borderColor: checkResult.isCorrect ? 'var(--tertiary)' : 'var(--secondary)'
                      }}
                    >
                      <div className="row-between">
                        <span
                          className={`badge ${checkResult.isCorrect ? 'badge-tertiary' : 'badge-secondary'}`}
                        >
                          <CheckCircle2 size={13} />
                          {checkResult.isCorrect ? 'Natural!' : 'Suggested Fix'}
                        </span>
                        <button
                          className="btn btn-ghost"
                          onClick={() => speakJapanese(checkResult.correctedJapanese)}
                        >
                          <Volume2 size={16} /> Listen
                        </button>
                      </div>
                      <div className="jp" style={{ fontSize: 17, fontWeight: 700 }}>
                        {checkResult.correctedJapanese}
                      </div>
                      {readingMode === 'beginner' && (
                        <div className="romaji-text">{checkResult.correctedRomaji}</div>
                      )}
                      {checkResult.englishMeaning && (
                        <div style={{ fontSize: 13 }}>{checkResult.englishMeaning}</div>
                      )}
                      <div style={{ fontSize: 13, color: 'var(--text-muted)' }}>
                        {checkResult.shortWhy}
                      </div>
                    </div>
                  )}
                </div>
              )}
            </div>
          </div>
        ) : (
          <div className="stack-sm" style={{ maxHeight: 420, overflowY: 'auto' }}>
            {results.length === 0 ? (
              <div className="card-low" style={{ textAlign: 'center', padding: 24 }}>
                <div style={{ fontWeight: 600, marginBottom: 6 }}>
                  No offline match for "{query}"
                </div>
                <div style={{ fontSize: 13, color: 'var(--text-muted)', marginBottom: 12 }}>
                  Click <strong>Ask AI</strong> above to define any word and test it immediately.
                </div>
              </div>
            ) : (
              results.map((entry) => (
                <div
                  key={entry.id}
                  className="card-low card-clickable row-between"
                  style={{ padding: '12px 14px' }}
                  onClick={() => {
                    setSelected(entry);
                    setLabTab('speak');
                    setCheckResult(null);
                    setTestSentence('');
                  }}
                >
                  <div>
                    <div className="row" style={{ gap: 8 }}>
                      <strong className="jp" style={{ fontSize: 17 }}>
                        {entry.japanese}
                      </strong>
                      {entry.kanji && (
                        <span className="jp" style={{ fontSize: 13, color: 'var(--text-muted)' }}>
                          {entry.kanji}
                        </span>
                      )}
                      {readingMode === 'beginner' && (
                        <span className="romaji-text" style={{ fontSize: 13 }}>
                          {entry.romaji}
                        </span>
                      )}
                    </div>
                    <div style={{ fontSize: 13, color: 'var(--text-muted)' }}>{entry.english}</div>
                  </div>
                  <div className="row" style={{ gap: 6 }}>
                    <span className="badge badge-muted">{entry.partOfSpeech}</span>
                    <span style={{ fontSize: 12, color: 'var(--primary)', fontWeight: 600 }}>
                      Test →
                    </span>
                  </div>
                </div>
              ))
            )}
          </div>
        )}
      </div>
    </div>
  );
};
