import React, { useMemo, useState } from 'react';
import { ArrowLeft, CheckCircle2, Gamepad2, Plus, RotateCcw, Sparkles, Volume2 } from 'lucide-react';
import { AiSettings, ReadingMode, ScratchLesson } from '../types/japanese';
import { SCRATCH_LESSONS } from '../data/scratchCurriculum';
import { toRomaji } from '../data/romajiConverter';
import { speakJapanese } from '../services/speechService';
import { generateSentenceLadder } from '../services/tutorService';
import { PronunciationCard } from '../components/PronunciationCard';
import { PracticeSandbox } from '../components/PracticeSandbox';
import { KuroMascot } from '../components/KuroMascot';

interface ScratchViewProps {
  readingMode: ReadingMode;
  aiSettings: AiSettings;
  completedIds: string[];
  onBack: () => void;
  onCompleteLesson: (lessonId: string) => void;
}

const SCRAMBLE_ROUNDS = SCRATCH_LESSONS.flatMap((l) =>
  l.steps
    .filter((s) => s.isPracticeStep && s.practiceBoxOrder && s.practiceBoxOrder.length > 0)
    .map((s) => ({
      id: `${l.id}_${s.id}`,
      lessonTitle: l.title,
      english: s.english,
      japanese: s.japanese,
      romaji: s.romaji,
      order: s.practiceBoxOrder!
    }))
);

export const ScratchView: React.FC<ScratchViewProps> = ({
  readingMode,
  aiSettings,
  completedIds,
  onBack,
  onCompleteLesson
}) => {
  const [lessons, setLessons] = useState<ScratchLesson[]>(SCRATCH_LESSONS);
  const [customTopic, setCustomTopic] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);
  const [genNote, setGenNote] = useState<string | null>(null);

  const [viewTab, setViewTab] = useState<'ladders' | 'game'>('ladders');
  const [selectedLesson, setSelectedLesson] = useState<ScratchLesson>(SCRATCH_LESSONS[0]);
  const [stepIdx, setStepIdx] = useState(0);
  const [pickedBoxes, setPickedBoxes] = useState<string[]>([]);
  const [practiceStatus, setPracticeStatus] = useState<'idle' | 'correct' | 'wrong'>('idle');

  // Speed Scramble Minigame state
  const [gameIdx, setGameIdx] = useState(0);
  const [gamePicked, setGamePicked] = useState<string[]>([]);
  const [gameStatus, setGameStatus] = useState<'idle' | 'correct' | 'wrong'>('idle');
  const [gameScore, setGameScore] = useState(0);

  const dynamicScrambleRounds = useMemo(
    () =>
      lessons.flatMap((l) =>
        l.steps
          .filter((s) => s.isPracticeStep && s.practiceBoxOrder && s.practiceBoxOrder.length > 0)
          .map((s) => ({
            id: `${l.id}_${s.id}`,
            lessonTitle: l.title,
            english: s.english,
            japanese: s.japanese,
            romaji: s.romaji,
            order: s.practiceBoxOrder!
          }))
      ),
    [lessons]
  );

  const step = selectedLesson.steps[stepIdx];
  const gameRound = dynamicScrambleRounds[gameIdx % dynamicScrambleRounds.length] ?? SCRAMBLE_ROUNDS[0];

  const handleGenerateLadder = async () => {
    if (isGenerating) return;
    setIsGenerating(true);
    setGenNote(null);
    try {
      const { lesson, source } = await generateSentenceLadder(
        aiSettings,
        lessons.length + 1,
        customTopic,
        lessons.map((l) => l.title)
      );
      setLessons((prev) => [...prev, lesson]);
      selectLesson(lesson);
      setCustomTopic('');
      setGenNote(
        source === 'offline'
          ? `Added new ladder "${lesson.title}"! (Enable Gemini or WebGPU AI for custom-topic ladders.)`
          : `Generated custom ladder "${lesson.title}" with ${source.toUpperCase()}!`
      );
    } finally {
      setIsGenerating(false);
    }
  };

  const shuffledBoxes = useMemo(() => {
    const order = step.practiceBoxOrder ?? [];
    return [...order].sort(() => Math.random() - 0.5);
  }, [step.id]);

  const shuffledGameBoxes = useMemo(
    () => [...gameRound.order].sort(() => Math.random() - 0.5),
    [gameRound.id, gameIdx]
  );

  const selectLesson = (lesson: ScratchLesson) => {
    setSelectedLesson(lesson);
    setStepIdx(0);
    setPickedBoxes([]);
    setPracticeStatus('idle');
  };

  const handleCheckBoxes = () => {
    const expected = (step.practiceBoxOrder ?? []).join(' ');
    const actual = pickedBoxes.join(' ');
    if (actual === expected) {
      setPracticeStatus('correct');
      onCompleteLesson(selectedLesson.id);
      onCompleteLesson('mod_scratch');
      speakJapanese(step.japanese);
    } else {
      setPracticeStatus('wrong');
    }
  };

  return (
    <div className="stack">
      <div className="row-between">
        <div className="row">
          <button className="btn btn-outline" onClick={onBack}>
            <ArrowLeft size={16} /> Back
          </button>
          <KuroMascot pose="walking" size={50} />
          <div>
            <h2 style={{ margin: 0, fontSize: 20 }}>Learn From Scratch (Sentence Ladders)</h2>
            <div style={{ fontSize: 12, color: 'var(--text-muted)' }}>
              Progressive ladders starting with です + Speed Scramble Minigame!
            </div>
          </div>
        </div>
        <div className="nav-tabs">
          <button className={`nav-tab ${viewTab === 'ladders' ? 'active' : ''}`} onClick={() => setViewTab('ladders')}>
            Sentence Ladders
          </button>
          <button className={`nav-tab ${viewTab === 'game' ? 'active' : ''}`} onClick={() => setViewTab('game')}>
            <Gamepad2 size={14} /> Speed Scramble
          </button>
        </div>
      </div>

      {viewTab === 'game' ? (
        <div className="card stack" style={{ maxWidth: 620, margin: '0 auto', width: '100%' }}>
          <div className="row-between">
            <span className="badge badge-primary">Score: {gameScore}</span>
            <span className="badge badge-muted">{gameRound.lessonTitle}</span>
          </div>
          <div className="card-low" style={{ padding: 16 }}>
            <div style={{ fontSize: 12, color: 'var(--text-muted)' }}>Assemble the Japanese sentence:</div>
            <div style={{ fontSize: 21, fontWeight: 800 }}>{gameRound.english}</div>
          </div>
          <div
            className="card-low row"
            style={{ minHeight: 56, borderStyle: 'dashed', borderColor: 'var(--primary)' }}
          >
            {gamePicked.length === 0 ? (
              <span style={{ fontSize: 13, color: 'var(--text-muted)' }}>Tap the tiles below in order…</span>
            ) : (
              gamePicked.map((b, i) => (
                <button
                  key={`${b}_${i}`}
                  className="btn btn-primary"
                  style={{ flexDirection: 'column', gap: 1, padding: '8px 12px' }}
                  onClick={() => {
                    setGamePicked((p) => p.filter((_, idx) => idx !== i));
                    setGameStatus('idle');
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
            {shuffledGameBoxes.map((b, i) => {
              const used = gamePicked.filter((x) => x === b).length;
              const total = shuffledGameBoxes.filter((x) => x === b).length;
              return (
                <button
                  key={`${b}_${i}`}
                  className="btn btn-outline"
                  style={{ flexDirection: 'column', gap: 1, padding: '8px 12px' }}
                  disabled={used >= total}
                  onClick={() => {
                    setGamePicked((p) => [...p, b]);
                    setGameStatus('idle');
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
              disabled={gamePicked.length === 0}
              onClick={() => {
                const ok = gamePicked.join(' ') === gameRound.order.join(' ');
                setGameStatus(ok ? 'correct' : 'wrong');
                if (ok) {
                  setGameScore((s) => s + 1);
                  onCompleteLesson('mod_scratch');
                  speakJapanese(gameRound.japanese);
                }
              }}
            >
              Check
            </button>
            <button
              className="btn btn-outline"
              onClick={() => {
                setGamePicked([]);
                setGameStatus('idle');
              }}
            >
              <RotateCcw size={15} /> Reset
            </button>
            {gameStatus === 'correct' && (
              <button
                className="btn btn-tertiary"
                onClick={() => {
                  setGameIdx((i) => i + 1);
                  setGamePicked([]);
                  setGameStatus('idle');
                }}
              >
                Next Scramble →
              </button>
            )}
          </div>
          {gameStatus === 'correct' && (
            <div className="card-low" style={{ borderColor: 'var(--tertiary)' }}>
              <strong style={{ color: 'var(--tertiary)' }}>🎉 Perfect!</strong>{' '}
              <span className="jp">{gameRound.japanese}</span>
              {readingMode === 'beginner' && <div className="romaji-text">{gameRound.romaji}</div>}
            </div>
          )}
          {gameStatus === 'wrong' && (
            <div className="card-low" style={{ borderColor: 'var(--danger)' }}>
              <strong style={{ color: 'var(--danger)' }}>Try again!</strong> Put the topic/place first and verb at the end!
            </div>
          )}
        </div>
      ) : (
        <>
          <div className="card-low row-between" style={{ padding: '12px 14px' }}>
            <div className="row" style={{ flex: 1, minWidth: 220 }}>
              <input
                className="input"
                style={{ flex: 1, minWidth: 180 }}
                placeholder="Optional topic (e.g. ordering ramen, weather, gym) or leave blank…"
                value={customTopic}
                onChange={(e) => setCustomTopic(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleGenerateLadder()}
              />
              <button
                className="btn btn-primary"
                disabled={isGenerating}
                onClick={handleGenerateLadder}
              >
                {aiSettings.mode !== 'offline' ? <Sparkles size={15} /> : <Plus size={15} />}
                {isGenerating ? 'Generating…' : 'Generate New Ladder'}
              </button>
            </div>
          </div>

          {genNote && (
            <div className="card-low" style={{ padding: '8px 12px', fontSize: 13, borderColor: 'var(--primary)' }}>
              ✨ {genNote}
            </div>
          )}

          <div className="row">
            {lessons.map((lesson) => {
              const isSel = lesson.id === selectedLesson.id;
              const done = completedIds.includes(lesson.id);
              return (
                <button
                  key={lesson.id}
                  className={`chip ${isSel ? 'active' : ''}`}
                  onClick={() => selectLesson(lesson)}
                >
                  <span>{lesson.emoji}</span>
                  <span>
                    {lesson.orderNumber}. {lesson.title}
                  </span>
                  {done && <CheckCircle2 size={13} />}
                </button>
              );
            })}
          </div>

          {!step.isPracticeStep && (
            <PracticeSandbox
              title={`Try Typing Your Own Variation (${selectedLesson.focusVerbJapanese})`}
              prompt="Practice typing this pattern in Romaji or Japanese to check your grammar:"
              placeholder={`e.g. ${step.romaji}`}
              exampleStarter={step.japanese}
              readingMode={readingMode}
              aiSettings={aiSettings}
              onSuccess={() => onCompleteLesson(selectedLesson.id)}
            />
          )}

          <div className="card stack">
            <div className="row-between">
              <span className="badge badge-primary">{step.stepTag}</span>
              <span style={{ fontSize: 12, color: 'var(--text-muted)' }}>
                Step {stepIdx + 1} of {selectedLesson.steps.length}
              </span>
            </div>

            <div className="progress-bar">
              <div
                className="progress-fill"
                style={{ width: `${((stepIdx + 1) / selectedLesson.steps.length) * 100}%` }}
              />
            </div>

            {!step.isPracticeStep ? (
              <div className="stack">
                <div className="card-low stack-sm">
                  <div className="row-between">
                    <div className="jp" style={{ fontSize: 28, fontWeight: 800 }}>
                      {step.japanese}
                    </div>
                    <button className="btn btn-primary" onClick={() => speakJapanese(step.japanese)}>
                      <Volume2 size={16} /> Listen
                    </button>
                  </div>
                  {readingMode === 'beginner' && (
                    <div className="romaji-text" style={{ fontSize: 16 }}>
                      {step.romaji}
                    </div>
                  )}
                  <div style={{ fontSize: 17, fontWeight: 600 }}>{step.english}</div>
                  <div style={{ fontSize: 13, color: 'var(--text-muted)' }}>{step.shortNote}</div>
                </div>

                {step.breakdown && step.breakdown.length > 0 && (
                  <div className="row">
                    {step.breakdown.map((b, idx) => (
                      <div
                        key={`${b.japanese}_${idx}`}
                        className="card-low"
                        style={{ padding: '8px 12px', textAlign: 'center' }}
                      >
                        <div className="jp" style={{ fontWeight: 800, fontSize: 16 }}>
                          {b.japanese}
                        </div>
                        {readingMode === 'beginner' && (
                          <div style={{ fontSize: 11, color: 'var(--primary)' }}>{b.romaji}</div>
                        )}
                        <div style={{ fontSize: 11, color: 'var(--text-muted)' }}>{b.meaning}</div>
                      </div>
                    ))}
                  </div>
                )}

                <PronunciationCard
                  targetJapanese={step.japanese}
                  targetRomaji={step.romaji}
                  targetEnglish={step.english}
                  readingMode={readingMode}
                />
              </div>
            ) : (
              <div className="stack">
                <div className="card-low stack-sm">
                  <div style={{ fontSize: 13, color: 'var(--text-muted)' }}>Build this Japanese sentence:</div>
                  <div style={{ fontSize: 20, fontWeight: 800 }}>{step.english}</div>
                  <div style={{ fontSize: 13, color: 'var(--text-muted)' }}>{step.shortNote}</div>
                </div>

                <div
                  className="card-low row"
                  style={{ minHeight: 58, borderStyle: 'dashed', borderColor: 'var(--primary)' }}
                >
                  {pickedBoxes.length === 0 ? (
                    <span style={{ fontSize: 13, color: 'var(--text-muted)' }}>
                      Tap the tiles below in the right order…
                    </span>
                  ) : (
                    pickedBoxes.map((box, i) => (
                      <button
                        key={`${box}_${i}`}
                        className="btn btn-primary"
                        style={{ flexDirection: 'column', gap: 1, padding: '8px 12px' }}
                        onClick={() => {
                          setPickedBoxes((prev) => prev.filter((_, idx) => idx !== i));
                          setPracticeStatus('idle');
                        }}
                      >
                        <span className="jp" style={{ fontSize: 15 }}>{box}</span>
                        {readingMode === 'beginner' && (
                          <span style={{ fontSize: 11, opacity: 0.85 }}>{toRomaji(box)}</span>
                        )}
                      </button>
                    ))
                  )}
                </div>

                <div className="row">
                  {shuffledBoxes.map((box, i) => {
                    const usedCount = pickedBoxes.filter((b) => b === box).length;
                    const totalCount = shuffledBoxes.filter((b) => b === box).length;
                    const disabled = usedCount >= totalCount;
                    return (
                      <button
                        key={`${box}_${i}`}
                        className="btn btn-outline"
                        style={{ flexDirection: 'column', gap: 1, padding: '8px 12px' }}
                        disabled={disabled}
                        onClick={() => {
                          setPickedBoxes((prev) => [...prev, box]);
                          setPracticeStatus('idle');
                        }}
                      >
                        <span className="jp" style={{ fontSize: 15 }}>{box}</span>
                        {readingMode === 'beginner' && (
                          <span className="romaji-text" style={{ fontSize: 11 }}>{toRomaji(box)}</span>
                        )}
                      </button>
                    );
                  })}
                </div>

                <div className="row">
                  <button
                    className="btn btn-primary"
                    onClick={handleCheckBoxes}
                    disabled={pickedBoxes.length === 0}
                  >
                    Check Answer
                  </button>
                  <button
                    className="btn btn-outline"
                    onClick={() => {
                      setPickedBoxes([]);
                      setPracticeStatus('idle');
                    }}
                  >
                    <RotateCcw size={15} /> Reset
                  </button>
                </div>

                {practiceStatus === 'correct' && (
                  <div className="card-low" style={{ borderColor: 'var(--tertiary)' }}>
                    <strong style={{ color: 'var(--tertiary)' }}>
                      🎉 Perfect! <span className="jp">{step.japanese}</span>
                    </strong>
                    {readingMode === 'beginner' && <div className="romaji-text">{step.romaji}</div>}
                  </div>
                )}
                {practiceStatus === 'wrong' && (
                  <div className="card-low" style={{ borderColor: 'var(--danger)' }}>
                    <strong style={{ color: 'var(--danger)' }}>Not quite!</strong> Remember: Topic (は) first,
                    Verb at the very end!
                  </div>
                )}
              </div>
            )}

            <div className="row-between" style={{ paddingTop: 10, borderTop: '1px solid var(--border)' }}>
              <button
                className="btn btn-outline"
                disabled={stepIdx === 0}
                onClick={() => {
                  setStepIdx((i) => Math.max(0, i - 1));
                  setPickedBoxes([]);
                  setPracticeStatus('idle');
                }}
              >
                ← Previous Step
              </button>
              {stepIdx < selectedLesson.steps.length - 1 ? (
                <button
                  className="btn btn-primary"
                  onClick={() => {
                    setStepIdx((i) => i + 1);
                    setPickedBoxes([]);
                    setPracticeStatus('idle');
                  }}
                >
                  Next Step →
                </button>
              ) : (
                <button
                  className="btn btn-tertiary"
                  onClick={() => {
                    onCompleteLesson(selectedLesson.id);
                    onCompleteLesson('mod_scratch');
                    const nextIdx = lessons.findIndex((l) => l.id === selectedLesson.id) + 1;
                    if (nextIdx < lessons.length) {
                      selectLesson(lessons[nextIdx]);
                    }
                  }}
                >
                  <CheckCircle2 size={15} /> Complete &amp; Next Ladder →
                </button>
              )}
            </div>
          </div>
        </>
      )}
    </div>
  );
};
