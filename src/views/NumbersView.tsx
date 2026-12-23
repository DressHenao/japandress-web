import React, { useMemo, useState } from 'react';
import { ArrowLeft, CheckCircle2, Volume2 } from 'lucide-react';
import { AiSettings, ReadingMode } from '../types/japanese';
import {
  BASIC_NUMBERS,
  BIG_NUMBERS,
  COUNTERS,
  numberToJapanese
} from '../data/numbersCurriculum';
import { speakJapanese } from '../services/speechService';
import { PracticeSandbox } from '../components/PracticeSandbox';
import { KuroMascot } from '../components/KuroMascot';

interface NumbersViewProps {
  readingMode: ReadingMode;
  aiSettings: AiSettings;
  onBack: () => void;
  onComplete: () => void;
}

export const NumbersView: React.FC<NumbersViewProps> = ({
  readingMode,
  aiSettings,
  onBack,
  onComplete
}) => {
  const [tab, setTab] = useState<'builder' | 'counters' | 'quiz'>('builder');
  const [numValue, setNumValue] = useState(345);
  const [counterId, setCounterId] = useState(COUNTERS[0].id);
  const [quizSeed, setQuizSeed] = useState(1);
  const [quizFeedback, setQuizFeedback] = useState<'correct' | 'wrong' | null>(null);

  const built = numberToJapanese(numValue);
  const activeCounter = COUNTERS.find((c) => c.id === counterId) ?? COUNTERS[0];

  const quizQuestion = useMemo(() => {
    const c = COUNTERS[quizSeed % COUNTERS.length];
    const entry = c.entries[(quizSeed * 3) % c.entries.length];
    const distractors = c.entries
      .filter((e) => e.count !== entry.count)
      .sort(() => Math.random() - 0.5)
      .slice(0, 3);
    const options = [entry, ...distractors].sort(() => Math.random() - 0.5);
    return { counter: c, target: entry, options };
  }, [quizSeed]);

  return (
    <div className="stack">
      <div className="row-between">
        <div className="row">
          <button className="btn btn-outline" onClick={onBack}>
            <ArrowLeft size={16} /> Back
          </button>
          <KuroMascot pose="sitting" size={58} />
          <div>
            <h2 style={{ margin: 0, fontSize: 20 }}>Numbers &amp; Japanese Counters</h2>
            <div style={{ fontSize: 12, color: 'var(--text-muted)' }}>
              Interactive 0–9,999 converter, 6 essential counters, and endless counting quiz.
            </div>
          </div>
        </div>
        <div className="nav-tabs">
          <button className={`nav-tab ${tab === 'builder' ? 'active' : ''}`} onClick={() => setTab('builder')}>
            Number Builder
          </button>
          <button className={`nav-tab ${tab === 'counters' ? 'active' : ''}`} onClick={() => setTab('counters')}>
            Counters (6)
          </button>
          <button className={`nav-tab ${tab === 'quiz' ? 'active' : ''}`} onClick={() => setTab('quiz')}>
            Counting Quiz
          </button>
        </div>
      </div>

      {tab === 'builder' && (
        <div className="stack">
          <div className="card stack">
            <div className="row-between">
              <strong>Live 0–9,999 Converter</strong>
              <input
                type="number"
                className="input"
                style={{ width: 140 }}
                min={0}
                max={9999}
                value={numValue}
                onChange={(e) => setNumValue(Math.max(0, Math.min(9999, Number(e.target.value) || 0)))}
              />
            </div>
            <input
              type="range"
              min={0}
              max={9999}
              value={numValue}
              onChange={(e) => setNumValue(Number(e.target.value))}
            />
            <div className="card-low row-between">
              <div>
                <div className="jp" style={{ fontSize: 28, fontWeight: 800 }}>
                  {built.hiragana}
                </div>
                {readingMode === 'beginner' && <div className="romaji-text">{built.romaji}</div>}
              </div>
              <button className="btn btn-primary" onClick={() => speakJapanese(built.hiragana)}>
                <Volume2 size={16} /> Listen
              </button>
            </div>
            <div className="row">
              {[7, 42, 300, 600, 800, 1980, 3000, 8500].map((preset) => (
                <button key={preset} className="chip" onClick={() => setNumValue(preset)}>
                  {preset}
                </button>
              ))}
            </div>
          </div>

          <div className="grid-2">
            <div className="card stack-sm">
              <strong>0 – 10</strong>
              {BASIC_NUMBERS.map((n) => (
                <div
                  key={n.value}
                  className="card-low row-between card-clickable"
                  style={{ padding: '8px 12px' }}
                  onClick={() => speakJapanese(n.hiragana)}
                >
                  <div className="row">
                    <strong>{n.value}</strong>
                    <span className="jp" style={{ fontWeight: 700 }}>{n.kanji}</span>
                    <span className="jp">{n.hiragana}</span>
                    {readingMode === 'beginner' && <span className="romaji-text">{n.romaji}</span>}
                  </div>
                  <Volume2 size={14} />
                </div>
              ))}
            </div>

            <div className="card stack-sm">
              <strong>Big Numbers &amp; Sound Changes</strong>
              {BIG_NUMBERS.map((n) => (
                <div
                  key={n.value}
                  className="card-low row-between card-clickable"
                  style={{ padding: '8px 12px' }}
                  onClick={() => speakJapanese(n.hiragana)}
                >
                  <div>
                    <div className="row">
                      <strong>{n.value.toLocaleString()}</strong>
                      <span className="jp" style={{ fontWeight: 700 }}>{n.hiragana}</span>
                      {readingMode === 'beginner' && <span className="romaji-text">{n.romaji}</span>}
                    </div>
                    {n.note && <div style={{ fontSize: 11, color: 'var(--secondary)' }}>{n.note}</div>}
                  </div>
                  <Volume2 size={14} />
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {tab === 'counters' && (
        <div className="stack">
          <div className="row">
            {COUNTERS.map((c) => (
              <button
                key={c.id}
                className={`chip ${c.id === activeCounter.id ? 'active' : ''}`}
                onClick={() => setCounterId(c.id)}
              >
                {c.emoji} {c.title} ({c.counterHiragana})
              </button>
            ))}
          </div>

          <PracticeSandbox
            title={`Practice Counting with ${activeCounter.title} (${activeCounter.counterHiragana})`}
            prompt={`Write a Japanese sentence using any count from ${activeCounter.title} (e.g. ${activeCounter.entries[2].hiragana} / ${activeCounter.entries[2].romaji}):`}
            placeholder={`e.g. ${activeCounter.entries[2].romaji} kudasai`}
            expectedTokens={activeCounter.entries.flatMap((e) => [e.hiragana, e.romaji])}
            targetLabel={`${activeCounter.counterHiragana} (${activeCounter.title})`}
            exampleStarter={`${activeCounter.entries[2].hiragana} ください。`}
            readingMode={readingMode}
            aiSettings={aiSettings}
            onSuccess={onComplete}
          />

          <div className="card stack">
            <div>
              <div style={{ fontSize: 18, fontWeight: 800 }}>
                {activeCounter.emoji} {activeCounter.title} —{' '}
                <span className="jp" style={{ color: 'var(--primary)' }}>
                  {activeCounter.counterHiragana}
                </span>
              </div>
              <div style={{ fontSize: 13, color: 'var(--text-muted)' }}>
                Used for: {activeCounter.usedFor}
              </div>
              <div style={{ fontSize: 12, color: 'var(--secondary)', marginTop: 4 }}>
                💡 {activeCounter.tip}
              </div>
            </div>

            <div className="grid-2">
              {activeCounter.entries.map((e) => (
                <div
                  key={e.count}
                  className="card-low row-between card-clickable"
                  style={{
                    padding: '10px 14px',
                    borderColor: e.irregular ? 'var(--secondary)' : 'var(--border)'
                  }}
                  onClick={() => speakJapanese(e.hiragana)}
                >
                  <div className="row">
                    <span className={`badge ${e.irregular ? 'badge-secondary' : 'badge-muted'}`}>
                      {e.count}
                    </span>
                    <strong className="jp" style={{ fontSize: 18 }}>
                      {e.hiragana}
                    </strong>
                    {readingMode === 'beginner' && <span className="romaji-text">{e.romaji}</span>}
                  </div>
                  <Volume2 size={15} />
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {tab === 'quiz' && (
        <div className="card stack" style={{ maxWidth: 520, margin: '0 auto' }}>
          <div className="card-low" style={{ textAlign: 'center', padding: 20 }}>
            <div style={{ fontSize: 34 }}>{quizQuestion.counter.emoji}</div>
            <div style={{ fontSize: 13, color: 'var(--text-muted)' }}>
              {quizQuestion.counter.title} ({quizQuestion.counter.counterHiragana})
            </div>
            <div style={{ fontSize: 22, fontWeight: 800, marginTop: 6 }}>
              How do you count <strong>{quizQuestion.target.count}</strong>?
            </div>
          </div>
          <div className="grid-2">
            {quizQuestion.options.map((opt) => (
              <button
                key={opt.count}
                className="btn btn-outline"
                style={{ padding: 14, flexDirection: 'column', gap: 2 }}
                onClick={() => {
                  const ok = opt.count === quizQuestion.target.count;
                  setQuizFeedback(ok ? 'correct' : 'wrong');
                  if (ok) {
                    onComplete();
                    speakJapanese(quizQuestion.target.hiragana);
                  }
                }}
              >
                <span className="jp" style={{ fontSize: 18, fontWeight: 700 }}>{opt.hiragana}</span>
                {readingMode === 'beginner' && (
                  <span className="romaji-text" style={{ fontSize: 12 }}>{opt.romaji}</span>
                )}
              </button>
            ))}
          </div>
          {quizFeedback && (
            <div className="row-between card-low">
              <strong style={{ color: quizFeedback === 'correct' ? 'var(--tertiary)' : 'var(--danger)' }}>
                {quizFeedback === 'correct'
                  ? `✅ ${quizQuestion.target.hiragana} (${quizQuestion.target.romaji})`
                  : `Answer: ${quizQuestion.target.hiragana} (${quizQuestion.target.romaji})`}
              </strong>
              <button
                className="btn btn-primary"
                onClick={() => {
                  setQuizSeed((s) => s + 1);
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
          <CheckCircle2 size={15} /> Mark Numbers Practiced
        </button>
      </div>
    </div>
  );
};
