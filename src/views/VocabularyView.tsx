import React, { useMemo, useState } from 'react';
import { ArrowLeft, BookmarkPlus, CheckCircle2, RotateCcw, Volume2 } from 'lucide-react';
import { AiSettings, ReadingMode, VocabCategory, VocabWord } from '../types/japanese';
import { VOCAB_BOX_CHALLENGES, VOCAB_WORDS } from '../data/vocabularyCurriculum';
import { toRomaji } from '../data/romajiConverter';
import { speakJapanese } from '../services/speechService';
import { PracticeSandbox } from '../components/PracticeSandbox';
import { KuroMascot } from '../components/KuroMascot';

interface VocabularyViewProps {
  readingMode: ReadingMode;
  aiSettings: AiSettings;
  onBack: () => void;
  onComplete: () => void;
  onAddSrs: (word: VocabWord) => void;
}

const CATEGORIES: Array<{ id: VocabCategory | 'ALL'; label: string }> = [
  { id: 'ALL', label: 'All (48)' },
  { id: 'ANIMALS', label: 'Animals' },
  { id: 'OBJECTS', label: 'Objects' },
  { id: 'TRANSPORTATION', label: 'Transport' },
  { id: 'FOOD_DRINK', label: 'Food & Drink' },
  { id: 'PLACES', label: 'Places' },
  { id: 'PEOPLE', label: 'People' }
];

export const VocabularyView: React.FC<VocabularyViewProps> = ({
  readingMode,
  aiSettings,
  onBack,
  onComplete,
  onAddSrs
}) => {
  const [mode, setMode] = useState<'words' | 'game'>('words');
  const [cat, setCat] = useState<VocabCategory | 'ALL'>('ALL');
  const [selectedWordId, setSelectedWordId] = useState<string>(VOCAB_WORDS[0].id);
  const [challengeIdx, setChallengeIdx] = useState(0);
  const [picked, setPicked] = useState<string[]>([]);
  const [status, setStatus] = useState<'idle' | 'correct' | 'wrong'>('idle');

  const filtered = cat === 'ALL' ? VOCAB_WORDS : VOCAB_WORDS.filter((w) => w.category === cat);
  const selectedWord = filtered.find((w) => w.id === selectedWordId) ?? filtered[0];
  const challenge = VOCAB_BOX_CHALLENGES[challengeIdx % VOCAB_BOX_CHALLENGES.length];

  const shuffled = useMemo(
    () => [...challenge.expectedBoxOrder].sort(() => Math.random() - 0.5),
    [challenge.id]
  );

  return (
    <div className="stack">
      <div className="row-between">
        <div className="row">
          <button className="btn btn-outline" onClick={onBack}>
            <ArrowLeft size={16} /> Back
          </button>
          <KuroMascot pose="standing" size={58} />
          <div>
            <h2 style={{ margin: 0, fontSize: 20 }}>Vocabulary &amp; Sentence Games</h2>
            <div style={{ fontSize: 12, color: 'var(--text-muted)' }}>
              48 high-frequency words with audio examples + Move Boxes sentence game.
            </div>
          </div>
        </div>
        <div className="nav-tabs">
          <button className={`nav-tab ${mode === 'words' ? 'active' : ''}`} onClick={() => setMode('words')}>
            Word Cards
          </button>
          <button className={`nav-tab ${mode === 'game' ? 'active' : ''}`} onClick={() => setMode('game')}>
            Move Boxes Game
          </button>
        </div>
      </div>

      {mode === 'words' ? (
        <>
          <div className="row">
            {CATEGORIES.map((c) => (
              <button
                key={c.id}
                className={`chip ${cat === c.id ? 'active' : ''}`}
                onClick={() => setCat(c.id)}
              >
                {c.label}
              </button>
            ))}
          </div>

          {selectedWord && (
            <PracticeSandbox
              title={`Practice Using ${selectedWord.emoji} ${selectedWord.japanese} (${selectedWord.english})`}
              prompt={`Click any word card below to practice it — write your own sentence using ${selectedWord.japanese} (${selectedWord.romaji}):`}
              placeholder={`e.g. ${selectedWord.exampleRomaji}`}
              expectedTokens={[selectedWord.japanese, selectedWord.romaji]}
              targetLabel={`${selectedWord.japanese} (${selectedWord.romaji})`}
              exampleStarter={selectedWord.exampleJapanese}
              readingMode={readingMode}
              aiSettings={aiSettings}
              onSuccess={onComplete}
            />
          )}

          <div className="grid-3">
            {filtered.map((w) => (
              <div
                key={w.id}
                className="card stack-sm card-clickable"
                style={{
                  borderColor: selectedWord?.id === w.id ? 'var(--primary)' : 'var(--border)'
                }}
                onClick={() => setSelectedWordId(w.id)}
              >
                <div className="row-between">
                  <span style={{ fontSize: 24 }}>{w.emoji}</span>
                  <div className="row" style={{ gap: 4 }}>
                    <button className="btn btn-ghost" onClick={() => speakJapanese(w.japanese)}>
                      <Volume2 size={16} />
                    </button>
                    <button className="btn btn-ghost" onClick={() => onAddSrs(w)} title="Add to Review">
                      <BookmarkPlus size={16} />
                    </button>
                  </div>
                </div>
                <div className="jp" style={{ fontSize: 22, fontWeight: 800 }}>
                  {w.japanese}
                </div>
                {readingMode === 'beginner' && <div className="romaji-text">{w.romaji}</div>}
                <div style={{ fontWeight: 600 }}>{w.english}</div>
                <div
                  className="card-low"
                  style={{ padding: '8px 10px', fontSize: 12, cursor: 'pointer' }}
                  onClick={() => speakJapanese(w.exampleJapanese)}
                >
                  <div className="jp" style={{ fontWeight: 600 }}>
                    {w.exampleJapanese}
                  </div>
                  <div style={{ color: 'var(--text-muted)' }}>{w.exampleEnglish}</div>
                </div>
              </div>
            ))}
          </div>
        </>
      ) : (
        <div className="card stack" style={{ maxWidth: 600, margin: '0 auto' }}>
          <div className="row-between">
            <span className="badge badge-primary">
              Challenge {(challengeIdx % VOCAB_BOX_CHALLENGES.length) + 1} / {VOCAB_BOX_CHALLENGES.length}
            </span>
          </div>
          <div className="card-low">
            <div style={{ fontSize: 12, color: 'var(--text-muted)' }}>Translate into Japanese:</div>
            <div style={{ fontSize: 20, fontWeight: 800 }}>{challenge.englishTask}</div>
            <div style={{ fontSize: 12, color: 'var(--text-muted)', marginTop: 4 }}>
              💡 {challenge.hint}
            </div>
          </div>

          <div
            className="card-low row"
            style={{ minHeight: 56, borderStyle: 'dashed', borderColor: 'var(--primary)' }}
          >
            {picked.length === 0 ? (
              <span style={{ fontSize: 13, color: 'var(--text-muted)' }}>Tap tiles below…</span>
            ) : (
              picked.map((b, i) => (
                <button
                  key={`${b}_${i}`}
                  className="btn btn-primary"
                  style={{ flexDirection: 'column', gap: 1, padding: '8px 12px' }}
                  onClick={() => {
                    setPicked((p) => p.filter((_, idx) => idx !== i));
                    setStatus('idle');
                  }}
                >
                  <span className="jp" style={{ fontSize: 15 }}>{b}</span>
                  {readingMode === 'beginner' && (
                    <span style={{ fontSize: 11, opacity: 0.85 }}>{toRomaji(b)}</span>
                  )}
                </button>
              ))
            )}
          </div>

          <div className="row">
            {shuffled.map((b, i) => {
              const used = picked.filter((x) => x === b).length;
              const total = shuffled.filter((x) => x === b).length;
              return (
                <button
                  key={`${b}_${i}`}
                  className="btn btn-outline"
                  style={{ flexDirection: 'column', gap: 1, padding: '8px 12px' }}
                  disabled={used >= total}
                  onClick={() => {
                    setPicked((p) => [...p, b]);
                    setStatus('idle');
                  }}
                >
                  <span className="jp" style={{ fontSize: 15 }}>{b}</span>
                  {readingMode === 'beginner' && (
                    <span className="romaji-text" style={{ fontSize: 11 }}>{toRomaji(b)}</span>
                  )}
                </button>
              );
            })}
          </div>

          <div className="row">
            <button
              className="btn btn-primary"
              disabled={picked.length === 0}
              onClick={() => {
                const ok = picked.join(' ') === challenge.expectedBoxOrder.join(' ');
                setStatus(ok ? 'correct' : 'wrong');
                if (ok) {
                  onComplete();
                  speakJapanese(challenge.targetJapanese);
                }
              }}
            >
              Check
            </button>
            <button
              className="btn btn-outline"
              onClick={() => {
                setPicked([]);
                setStatus('idle');
              }}
            >
              <RotateCcw size={15} /> Reset
            </button>
            {status === 'correct' && (
              <button
                className="btn btn-tertiary"
                onClick={() => {
                  setChallengeIdx((i) => i + 1);
                  setPicked([]);
                  setStatus('idle');
                }}
              >
                Next →
              </button>
            )}
          </div>

          {status === 'correct' && (
            <div className="card-low" style={{ borderColor: 'var(--tertiary)' }}>
              <strong style={{ color: 'var(--tertiary)' }}>🎉 Correct!</strong>{' '}
              <span className="jp">{challenge.targetJapanese}</span>
              {readingMode === 'beginner' && (
                <div className="romaji-text">{challenge.targetRomaji}</div>
              )}
            </div>
          )}
          {status === 'wrong' && (
            <div className="card-low" style={{ borderColor: 'var(--danger)' }}>
              <strong style={{ color: 'var(--danger)' }}>Try again!</strong> Check the hint above.
            </div>
          )}
        </div>
      )}

      <div style={{ textAlign: 'right' }}>
        <button className="btn btn-tertiary" onClick={onComplete}>
          <CheckCircle2 size={15} /> Mark Vocabulary Practiced
        </button>
      </div>
    </div>
  );
};
