import React, { useState } from 'react';
import { Sparkles, Trash2, Volume2 } from 'lucide-react';
import { ReadingMode, SrsCard } from '../types/japanese';
import { speakJapanese } from '../services/speechService';
import { KuroMascot } from '../components/KuroMascot';

interface ReviewSrsViewProps {
  cards: SrsCard[];
  readingMode: ReadingMode;
  onReview: (id: string, rating: 'again' | 'good' | 'easy') => void;
  onRemove: (id: string) => void;
  onSeedStarterDeck: () => void;
}

export const ReviewSrsView: React.FC<ReviewSrsViewProps> = ({
  cards,
  readingMode,
  onReview,
  onRemove,
  onSeedStarterDeck
}) => {
  const [revealed, setRevealed] = useState(false);
  const now = Date.now();
  const dueCards = cards.filter((c) => c.nextReviewAt <= now);
  const current = dueCards[0];

  return (
    <div className="stack">
      <div className="row-between">
        <div className="row">
          <KuroMascot pose={current ? 'sitting' : 'sleeping'} size={current ? 60 : 52} />
          <div>
            <h2 style={{ margin: 0, fontSize: 22 }}>Daily Review (Spaced Repetition)</h2>
            <div style={{ fontSize: 13, color: 'var(--text-muted)' }}>
              {dueCards.length} due now · {cards.length} total cards saved in your browser.
            </div>
          </div>
        </div>
        {cards.length === 0 && (
          <button className="btn btn-primary" onClick={onSeedStarterDeck}>
            <Sparkles size={15} /> Load 10 Starter Cards
          </button>
        )}
      </div>

      {current ? (
        <div className="card stack" style={{ maxWidth: 560, margin: '0 auto', width: '100%' }}>
          <div className="row-between">
            <span className="badge badge-primary">{current.category.toUpperCase()}</span>
            <button className="btn btn-outline" onClick={() => speakJapanese(current.frontJapanese)}>
              <Volume2 size={15} /> Hear
            </button>
          </div>

          <div style={{ textAlign: 'center', padding: '24px 10px' }}>
            <div className="jp" style={{ fontSize: 42, fontWeight: 800 }}>
              {current.frontJapanese}
            </div>
            {(readingMode === 'beginner' || revealed) && (
              <div className="romaji-text" style={{ fontSize: 17, marginTop: 4 }}>
                {current.frontRomaji}
              </div>
            )}
          </div>

          {!revealed ? (
            <button className="btn btn-primary" style={{ padding: 14 }} onClick={() => setRevealed(true)}>
              Show Answer
            </button>
          ) : (
            <div className="stack">
              <div className="card-low stack-sm" style={{ textAlign: 'center' }}>
                <div style={{ fontSize: 20, fontWeight: 800 }}>{current.backEnglish}</div>
                {current.exampleJapanese && (
                  <div style={{ fontSize: 14, color: 'var(--text-muted)' }}>
                    <span className="jp">{current.exampleJapanese}</span> — {current.exampleEnglish}
                  </div>
                )}
              </div>

              <div className="grid-3">
                <button
                  className="btn btn-secondary"
                  onClick={() => {
                    onReview(current.id, 'again');
                    setRevealed(false);
                  }}
                >
                  Again (10m)
                </button>
                <button
                  className="btn btn-primary"
                  onClick={() => {
                    onReview(current.id, 'good');
                    setRevealed(false);
                  }}
                >
                  Good ({current.reps === 0 ? '1d' : current.reps === 1 ? '3d' : `${Math.round(current.intervalDays * current.easeFactor)}d`})
                </button>
                <button
                  className="btn btn-tertiary"
                  onClick={() => {
                    onReview(current.id, 'easy');
                    setRevealed(false);
                  }}
                >
                  Easy (4d+)
                </button>
              </div>
            </div>
          )}
        </div>
      ) : (
        <div className="card stack-sm" style={{ textAlign: 'center', padding: 32, alignItems: 'center' }}>
          <KuroMascot pose="sleeping" size={160} />
          <div style={{ fontSize: 20, fontWeight: 800 }}>
            {cards.length === 0 ? 'Your Review Deck is Empty' : 'All Caught Up for Today!'}
          </div>
          <div style={{ fontSize: 13, color: 'var(--text-muted)' }}>
            {cards.length === 0
              ? 'Tap "Add to Review" on any Kana, Verb, Particle, or Looked-Up Word — or load the starter deck.'
              : 'Great work! Come back tomorrow or add new words via Search & Test (Ctrl+K).'}
          </div>
          {cards.length === 0 && (
            <div style={{ marginTop: 8 }}>
              <button className="btn btn-primary" onClick={onSeedStarterDeck}>
                <Sparkles size={15} /> Load 10 Starter Cards
              </button>
            </div>
          )}
        </div>
      )}

      {cards.length > 0 && (
        <div className="card stack-sm">
          <strong>Your Saved Deck ({cards.length})</strong>
          <div className="grid-2">
            {cards.map((c) => (
              <div key={c.id} className="card-low row-between" style={{ padding: '10px 12px' }}>
                <div>
                  <div className="jp" style={{ fontWeight: 700, fontSize: 16 }}>
                    {c.frontJapanese}
                  </div>
                  <div style={{ fontSize: 12, color: 'var(--text-muted)' }}>{c.backEnglish}</div>
                </div>
                <div className="row" style={{ gap: 4 }}>
                  <button className="btn btn-ghost" onClick={() => speakJapanese(c.frontJapanese)}>
                    <Volume2 size={14} />
                  </button>
                  <button className="btn btn-ghost" onClick={() => onRemove(c.id)} title="Remove">
                    <Trash2 size={14} />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
