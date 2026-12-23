import React, { useMemo, useState } from 'react';
import { ArrowLeft, BookmarkPlus, CheckCircle2, Volume2 } from 'lucide-react';
import { KanaChar, KanaScript, ReadingMode } from '../types/japanese';
import { HIRAGANA, KATAKANA, MODIFIED_KANA } from '../data/kanaCurriculum';
import { speakJapanese } from '../services/speechService';
import { DrawingCanvas } from '../components/DrawingCanvas';
import { KuroMascot } from '../components/KuroMascot';
import { PronunciationCard } from '../components/PronunciationCard';

interface KanaViewProps {
  readingMode: ReadingMode;
  onBack: () => void;
  onComplete: () => void;
  onAddSrs: (kana: KanaChar) => void;
}

export const KanaView: React.FC<KanaViewProps> = ({
  readingMode,
  onBack,
  onComplete,
  onAddSrs
}) => {
  const [script, setScript] = useState<KanaScript>('hiragana');
  const [mode, setMode] = useState<'chart' | 'quiz'>('chart');
  const [selected, setSelected] = useState<KanaChar>(HIRAGANA[0]);
  const [quizIdx, setQuizIdx] = useState(0);
  const [quizFeedback, setQuizFeedback] = useState<'correct' | 'wrong' | null>(null);
  const [score, setScore] = useState(0);

  const list = script === 'hiragana' ? HIRAGANA : script === 'katakana' ? KATAKANA : MODIFIED_KANA;

  const quizTarget = list[quizIdx % list.length];
  const quizOptions = useMemo(() => {
    const others = list
      .filter((k) => k.symbol !== quizTarget.symbol)
      .sort(() => Math.random() - 0.5)
      .slice(0, 3);
    return [quizTarget, ...others].sort(() => Math.random() - 0.5);
  }, [list, quizTarget]);

  const handleSelectScript = (next: KanaScript) => {
    setScript(next);
    const nextList = next === 'hiragana' ? HIRAGANA : next === 'katakana' ? KATAKANA : MODIFIED_KANA;
    setSelected(nextList[0]);
    setQuizIdx(0);
    setQuizFeedback(null);
  };

  return (
    <div className="stack">
      <div className="row-between">
        <div className="row">
          <button className="btn btn-outline" onClick={onBack}>
            <ArrowLeft size={16} /> Back
          </button>
          <KuroMascot pose="sitting" size={58} />
          <div>
            <h2 style={{ margin: 0, fontSize: 20 }}>Hiragana, Katakana &amp; Modified Sounds</h2>
            <div style={{ fontSize: 12, color: 'var(--text-muted)' }}>
              Tap any character to hear it, trace it on the writing pad, or test yourself.
            </div>
          </div>
        </div>
        <div className="nav-tabs">
          <button className={`nav-tab ${mode === 'chart' ? 'active' : ''}`} onClick={() => setMode('chart')}>
            Chart &amp; Practice
          </button>
          <button className={`nav-tab ${mode === 'quiz' ? 'active' : ''}`} onClick={() => setMode('quiz')}>
            Quick Quiz
          </button>
        </div>
      </div>

      <div className="row">
        <button className={`chip ${script === 'hiragana' ? 'active' : ''}`} onClick={() => handleSelectScript('hiragana')}>
          Hiragana (46)
        </button>
        <button className={`chip ${script === 'katakana' ? 'active' : ''}`} onClick={() => handleSelectScript('katakana')}>
          Katakana (46)
        </button>
        <button className={`chip ${script === 'modified' ? 'active' : ''}`} onClick={() => handleSelectScript('modified')}>
          Dakuten, Combos &amp; Small っ ({MODIFIED_KANA.length})
        </button>
      </div>

      {mode === 'chart' ? (
        <div className="grid-2" style={{ alignItems: 'start' }}>
          <div className="card">
            <div className="kana-grid">
              {list.map((k) => {
                const isSel = selected.symbol === k.symbol;
                return (
                  <button
                    key={`${k.script}_${k.symbol}`}
                    onClick={() => {
                      setSelected(k);
                      speakJapanese(k.symbol);
                    }}
                    style={{
                      border: `1.5px solid ${isSel ? 'var(--primary)' : 'var(--border)'}`,
                      background: isSel ? 'var(--primary-container)' : 'var(--surface-low)',
                      color: isSel ? 'var(--on-primary-container)' : 'var(--text)',
                      borderRadius: 12,
                      padding: '10px 4px',
                      cursor: 'pointer',
                      textAlign: 'center'
                    }}
                  >
                    <div className="jp" style={{ fontSize: 22, fontWeight: 700 }}>
                      {k.symbol}
                    </div>
                    <div style={{ fontSize: 11, fontWeight: 600, opacity: 0.8 }}>{k.romaji}</div>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="card stack">
            <div className="row-between">
              <div className="row">
                <span className="jp" style={{ fontSize: 44, fontWeight: 800, lineHeight: 1 }}>
                  {selected.symbol}
                </span>
                <div>
                  <div style={{ fontSize: 20, fontWeight: 800, color: 'var(--primary)' }}>
                    {selected.romaji}
                  </div>
                  <div style={{ fontSize: 12, color: 'var(--text-muted)' }}>{selected.row}</div>
                </div>
              </div>
              <div className="row">
                <button className="btn btn-outline" onClick={() => speakJapanese(selected.symbol)}>
                  <Volume2 size={15} /> Hear
                </button>
                <button className="btn btn-primary" onClick={() => onAddSrs(selected)}>
                  <BookmarkPlus size={15} /> Review
                </button>
              </div>
            </div>

            <div className="card-low stack-sm">
              <div style={{ fontSize: 13 }}>
                <strong>Sound:</strong> {selected.pronunciationTip}
              </div>
              <div style={{ fontSize: 13 }}>
                <strong>Memory trick:</strong> {selected.mnemonic}
              </div>
              <div className="row-between" style={{ paddingTop: 6, borderTop: '1px solid var(--border)' }}>
                <div>
                  <span style={{ fontSize: 12, color: 'var(--text-muted)' }}>Example: </span>
                  <strong className="jp" style={{ fontSize: 16 }}>
                    {selected.exampleWord}
                  </strong>{' '}
                  {readingMode === 'beginner' && (
                    <span className="romaji-text">({selected.exampleRomaji})</span>
                  )}{' '}
                  — {selected.exampleMeaning}
                </div>
                <button className="btn btn-ghost" onClick={() => speakJapanese(selected.exampleWord)}>
                  <Volume2 size={16} />
                </button>
              </div>
            </div>

            <DrawingCanvas
              guideText={selected.symbol}
              height={180}
              enableCheck
              onCheckResult={(passed) => {
                if (passed) onComplete();
              }}
            />

            <PronunciationCard
              targetJapanese={selected.exampleWord}
              targetRomaji={selected.exampleRomaji}
              targetEnglish={selected.exampleMeaning}
              readingMode={readingMode}
              title={`Speak Example (${selected.exampleMeaning})`}
              onMatched={onComplete}
            />
          </div>
        </div>
      ) : (
        <div className="card stack" style={{ maxWidth: 520, margin: '0 auto' }}>
          <div className="row-between">
            <span className="badge badge-primary">Score: {score}</span>
            <button className="btn btn-outline" onClick={() => speakJapanese(quizTarget.symbol)}>
              <Volume2 size={15} /> Hear Sound
            </button>
          </div>
          <div style={{ textAlign: 'center', padding: '18px 0' }}>
            <div className="jp" style={{ fontSize: 72, fontWeight: 800 }}>
              {quizTarget.symbol}
            </div>
            <div style={{ fontSize: 13, color: 'var(--text-muted)' }}>
              Pick the matching Romaji reading:
            </div>
          </div>
          <div className="grid-2">
            {quizOptions.map((opt) => (
              <button
                key={opt.symbol}
                className="btn btn-outline"
                style={{ padding: 14, fontSize: 16 }}
                onClick={() => {
                  const ok = opt.symbol === quizTarget.symbol;
                  setQuizFeedback(ok ? 'correct' : 'wrong');
                  if (ok) {
                    setScore((s) => s + 1);
                    onComplete();
                  }
                }}
              >
                {opt.romaji}
              </button>
            ))}
          </div>
          {quizFeedback && (
            <div className="row-between card-low">
              <span style={{ fontWeight: 700, color: quizFeedback === 'correct' ? 'var(--tertiary)' : 'var(--danger)' }}>
                {quizFeedback === 'correct'
                  ? `Correct! ${quizTarget.symbol} = ${quizTarget.romaji}`
                  : `Not quite — ${quizTarget.symbol} is "${quizTarget.romaji}"`}
              </span>
              <button
                className="btn btn-primary"
                onClick={() => {
                  setQuizIdx((i) => i + 1);
                  setQuizFeedback(null);
                }}
              >
                Next →
              </button>
            </div>
          )}
        </div>
      )}

      <div style={{ textAlign: 'right' }}>
        <button className="btn btn-tertiary" onClick={onComplete}>
          <CheckCircle2 size={16} /> Mark Kana Practiced
        </button>
      </div>
    </div>
  );
};
