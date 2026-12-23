import React, { useState } from 'react';
import { ArrowLeft, BookmarkPlus, CheckCircle2, Volume2 } from 'lucide-react';
import { AiSettings, GrammarParticleItem, ReadingMode } from '../types/japanese';
import { PARTICLE_PUZZLES, PARTICLES, PREPOSITIONS } from '../data/particlesCurriculum';
import { toRomaji } from '../data/romajiConverter';
import { speakJapanese } from '../services/speechService';
import { PracticeSandbox } from '../components/PracticeSandbox';
import { KuroMascot } from '../components/KuroMascot';

interface ParticlesViewProps {
  readingMode: ReadingMode;
  aiSettings: AiSettings;
  onBack: () => void;
  onComplete: () => void;
  onAddSrs: (item: GrammarParticleItem) => void;
}

export const ParticlesView: React.FC<ParticlesViewProps> = ({
  readingMode,
  aiSettings,
  onBack,
  onComplete,
  onAddSrs
}) => {
  const [tab, setTab] = useState<'particles' | 'prepositions' | 'game'>('particles');
  const [selectedItemId, setSelectedItemId] = useState<string>(PARTICLES[0].id);
  const [puzzleIdx, setPuzzleIdx] = useState(0);
  const [picked, setPicked] = useState<string | null>(null);
  const [score, setScore] = useState(0);

  const puzzle = PARTICLE_PUZZLES[puzzleIdx % PARTICLE_PUZZLES.length];
  const items = tab === 'particles' ? PARTICLES : PREPOSITIONS;
  const selectedItem = items.find((i) => i.id === selectedItemId) ?? items[0];

  return (
    <div className="stack">
      <div className="row-between">
        <div className="row">
          <button className="btn btn-outline" onClick={onBack}>
            <ArrowLeft size={16} /> Back
          </button>
          <KuroMascot pose="sitting" size={58} />
          <div>
            <h2 style={{ margin: 0, fontSize: 20 }}>Particles &amp; Prepositions + Game</h2>
            <div style={{ fontSize: 12, color: 'var(--text-muted)' }}>
              Core Japanese connectors with side-by-side contrast tips and fill-in puzzles.
            </div>
          </div>
        </div>
        <div className="nav-tabs">
          <button className={`nav-tab ${tab === 'particles' ? 'active' : ''}`} onClick={() => setTab('particles')}>
            Particles ({PARTICLES.length})
          </button>
          <button className={`nav-tab ${tab === 'prepositions' ? 'active' : ''}`} onClick={() => setTab('prepositions')}>
            Prepositions &amp; Positions ({PREPOSITIONS.length})
          </button>
          <button className={`nav-tab ${tab === 'game' ? 'active' : ''}`} onClick={() => setTab('game')}>
            Particle Game
          </button>
        </div>
      </div>

      {tab === 'game' ? (
        <div className="card stack" style={{ maxWidth: 600, margin: '0 auto' }}>
          <div className="row-between">
            <span className="badge badge-primary">Score: {score}</span>
            <span style={{ fontSize: 12, color: 'var(--text-muted)' }}>
              Puzzle {(puzzleIdx % PARTICLE_PUZZLES.length) + 1} / {PARTICLE_PUZZLES.length}
            </span>
          </div>

          <div className="card-low stack-sm" style={{ textAlign: 'center', padding: 20 }}>
            <div style={{ fontSize: 15, color: 'var(--text-muted)' }}>{puzzle.englishPrompt}</div>
            <div className="jp" style={{ fontSize: 24, fontWeight: 800 }}>
              {puzzle.beforeBlank}{' '}
              <span
                style={{
                  display: 'inline-block',
                  minWidth: 42,
                  padding: '2px 10px',
                  borderRadius: 10,
                  background: picked
                    ? picked === puzzle.correctParticle
                      ? 'var(--tertiary-container)'
                      : 'var(--secondary-container)'
                    : 'var(--primary-container)',
                  color: 'var(--on-primary-container)'
                }}
              >
                {picked ?? '＿'}
              </span>{' '}
              {puzzle.afterBlank}
            </div>
            {readingMode === 'beginner' && (
              <div className="romaji-text" style={{ fontSize: 13 }}>
                {toRomaji(puzzle.beforeBlank)} [ {picked ? toRomaji(picked) : '___'} ] {toRomaji(puzzle.afterBlank)}
              </div>
            )}
          </div>

          <div className="grid-2">
            {puzzle.options.map((opt) => (
              <button
                key={opt}
                className="btn btn-outline"
                style={{ padding: 14, flexDirection: 'column', gap: 2 }}
                onClick={() => {
                  setPicked(opt);
                  if (opt === puzzle.correctParticle) {
                    setScore((s) => s + 1);
                    onComplete();
                    speakJapanese(puzzle.fullJapanese);
                  }
                }}
              >
                <span className="jp" style={{ fontSize: 20, fontWeight: 700 }}>{opt}</span>
                {readingMode === 'beginner' && (
                  <span className="romaji-text" style={{ fontSize: 12 }}>{toRomaji(opt)}</span>
                )}
              </button>
            ))}
          </div>

          {picked && (
            <div
              className="card-low stack-sm"
              style={{
                borderColor: picked === puzzle.correctParticle ? 'var(--tertiary)' : 'var(--danger)'
              }}
            >
              <div className="row-between">
                <strong
                  style={{
                    color: picked === puzzle.correctParticle ? 'var(--tertiary)' : 'var(--danger)'
                  }}
                >
                  {picked === puzzle.correctParticle
                    ? '✅ Correct!'
                    : `Not quite — the answer is ${puzzle.correctParticle}`}
                </strong>
                <button className="btn btn-ghost" onClick={() => speakJapanese(puzzle.fullJapanese)}>
                  <Volume2 size={15} /> Hear
                </button>
              </div>
              <div style={{ fontSize: 13 }}>{puzzle.tip}</div>
              {readingMode === 'beginner' && (
                <div className="romaji-text">{puzzle.fullRomaji}</div>
              )}
              <button
                className="btn btn-primary"
                onClick={() => {
                  setPuzzleIdx((i) => i + 1);
                  setPicked(null);
                }}
              >
                Next Puzzle →
              </button>
            </div>
          )}
        </div>
      ) : (
        <div className="stack">
          {selectedItem && (
            <PracticeSandbox
              title={`Practice Using ${selectedItem.japanese} (${selectedItem.englishGloss})`}
              prompt={`Click any card below to switch target, then type a sentence using ${selectedItem.japanese} (${selectedItem.romaji}):`}
              placeholder={`e.g. ${selectedItem.exampleRomaji}`}
              expectedTokens={[
                selectedItem.japanese.split('(')[0].split('〜')[0].trim(),
                selectedItem.romaji.split('(')[0].split('…')[0].trim()
              ]}
              targetLabel={`${selectedItem.japanese} (${selectedItem.romaji})`}
              exampleStarter={selectedItem.exampleHiragana}
              readingMode={readingMode}
              aiSettings={aiSettings}
              onSuccess={onComplete}
            />
          )}

          <div className="grid-2">
            {items.map((item) => (
              <div
                key={item.id}
                className="card stack-sm card-clickable"
                style={{
                  borderColor: selectedItem?.id === item.id ? 'var(--primary)' : 'var(--border)'
                }}
                onClick={() => setSelectedItemId(item.id)}
              >
              <div className="row-between">
                <div className="row">
                  <span className="jp" style={{ fontSize: 28, fontWeight: 800, color: 'var(--primary)' }}>
                    {item.japanese}
                  </span>
                  <div>
                    <div style={{ fontWeight: 700 }}>{item.romaji}</div>
                    <div style={{ fontSize: 12, color: 'var(--text-muted)' }}>{item.englishGloss}</div>
                  </div>
                </div>
                <div className="row" style={{ gap: 4 }}>
                  <button className="btn btn-ghost" onClick={() => speakJapanese(item.exampleHiragana)}>
                    <Volume2 size={16} />
                  </button>
                  <button className="btn btn-ghost" onClick={() => onAddSrs(item)} title="Add to Review">
                    <BookmarkPlus size={16} />
                  </button>
                </div>
              </div>

              <div className="badge badge-muted" style={{ width: 'fit-content' }}>
                {item.pattern}
              </div>
              <div style={{ fontSize: 13 }}>{item.explanation}</div>
              <div style={{ fontSize: 12, color: 'var(--secondary)' }}>💡 {item.contrastTip}</div>
              <div className="card-low" style={{ padding: 10 }}>
                <div className="jp" style={{ fontWeight: 700 }}>
                  {item.exampleHiragana}
                </div>
                {readingMode === 'beginner' && (
                  <div className="romaji-text" style={{ fontSize: 12 }}>
                    {item.exampleRomaji}
                  </div>
                )}
                <div style={{ fontSize: 12, color: 'var(--text-muted)' }}>{item.exampleEnglish}</div>
              </div>
            </div>
          ))}
          </div>
        </div>
      )}

      <div style={{ textAlign: 'right' }}>
        <button className="btn btn-tertiary" onClick={onComplete}>
          <CheckCircle2 size={15} /> Mark Particles Practiced
        </button>
      </div>
    </div>
  );
};
