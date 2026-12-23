import React, { useState } from 'react';
import { ArrowLeft, CheckCircle2, Gamepad2, Send, Volume2 } from 'lucide-react';
import { AiSettings, ReadingMode, SentenceCheckMode, SentenceCheckResult } from '../types/japanese';
import { speakJapanese } from '../services/speechService';
import { checkSentenceWithAi } from '../services/tutorService';
import { capitalize, toRomaji } from '../data/romajiConverter';
import { KuroMascot } from '../components/KuroMascot';

interface SentenceCheckerViewProps {
  readingMode: ReadingMode;
  aiSettings: AiSettings;
  onBack: () => void;
  onComplete: () => void;
}

const SAMPLE_PROMPTS = [
  { label: 'Check particle mistake', text: 'basu o norimasu' },
  { label: 'Fill blank (_)', text: 'kafe _ koohii _ nomimasu' },
  { label: 'WH + は trap', text: 'dare wa kimasu ka' },
  { label: 'Place に vs で', text: 'kafe ni koohii o nomimasu' }
];

const BUG_HUNT_ROUNDS = [
  {
    id: 'bug_1',
    buggy: 'ここ で バス を のります。',
    meaning: 'I board the bus here.',
    fixed: 'ここ で バス に のります。',
    options: [
      'Change を → に (バス に のります)',
      'Change で → は (ここ は バス を)',
      'Remove ここ'
    ],
    correctIdx: 0,
    why: 'のります (to board/ride a vehicle) always takes に, never を!'
  },
  {
    id: 'bug_2',
    buggy: 'カフェ に コーヒー を のみます。',
    meaning: 'I drink coffee at the café.',
    fixed: 'カフェ で コーヒー を のみます。',
    options: [
      'Change を → が',
      'Change に → で (カフェ で)',
      'Add か at the end'
    ],
    correctIdx: 1,
    why: 'Drinking is an active verb at a place → use で (not に)!'
  },
  {
    id: 'bug_3',
    buggy: 'だれ は きます か？',
    meaning: 'Who is coming?',
    fixed: 'だれ が きます か？',
    options: [
      'Change は → が (だれ が)',
      'Change か → です',
      'Change きます → あります'
    ],
    correctIdx: 0,
    why: 'Never use は right after a WH-question word like だれ — always use が!'
  },
  {
    id: 'bug_4',
    buggy: 'わたし は にほんご を できます。',
    meaning: 'I can speak Japanese.',
    fixed: 'わたし は にほんご が できます。',
    options: [
      'Change は → に',
      'Change を → が (にほんご が できます)',
      'Change できます → あります'
    ],
    correctIdx: 1,
    why: 'できます (can) and すき (like) always take が!'
  }
];

export const SentenceCheckerView: React.FC<SentenceCheckerViewProps> = ({
  readingMode,
  aiSettings,
  onBack,
  onComplete
}) => {
  const [mode, setMode] = useState<SentenceCheckMode | 'GAME'>('CHECK_SENTENCE');
  const [input, setInput] = useState('');
  const [isChecking, setIsChecking] = useState(false);
  const [history, setHistory] = useState<SentenceCheckResult[]>([]);

  // Bug Hunt Minigame state
  const [bugIdx, setBugIdx] = useState(0);
  const [pickedBugOpt, setPickedBugOpt] = useState<number | null>(null);
  const [bugScore, setBugScore] = useState(0);

  const bugRound = BUG_HUNT_ROUNDS[bugIdx % BUG_HUNT_ROUNDS.length];

  const handleCheck = async () => {
    if (!input.trim() || isChecking || mode === 'GAME') return;
    setIsChecking(true);
    try {
      const result = await checkSentenceWithAi(aiSettings, input.trim(), mode);
      setHistory((prev) => [result, ...prev]);
      onComplete();
    } finally {
      setIsChecking(false);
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
            <h2 style={{ margin: 0, fontSize: 20 }}>Sentence Checker &amp; Particle Coach</h2>
            <div style={{ fontSize: 12, color: 'var(--text-muted)' }}>
              Type freely in Romaji or Japanese, use &ldquo;_&rdquo; for particle advice, or play Fix-the-Bug!
            </div>
          </div>
        </div>
        <div className="nav-tabs">
          <button
            className={`nav-tab ${mode === 'CHECK_SENTENCE' ? 'active' : ''}`}
            onClick={() => setMode('CHECK_SENTENCE')}
          >
            Check Sentence
          </button>
          <button
            className={`nav-tab ${mode === 'RECOMMEND_PARTICLE' ? 'active' : ''}`}
            onClick={() => setMode('RECOMMEND_PARTICLE')}
          >
            Recommend Particle
          </button>
          <button
            className={`nav-tab ${mode === 'GAME' ? 'active' : ''}`}
            onClick={() => setMode('GAME')}
          >
            <Gamepad2 size={14} /> Fix-the-Bug Game
          </button>
        </div>
      </div>

      {mode === 'GAME' ? (
        <div className="card stack" style={{ maxWidth: 600, margin: '0 auto', width: '100%' }}>
          <div className="row-between">
            <span className="badge badge-primary">Score: {bugScore}</span>
            <span className="badge badge-secondary">Spot the Grammar Mistake</span>
          </div>
          <div className="card-low stack-sm" style={{ padding: 18 }}>
            <div style={{ fontSize: 12, color: 'var(--text-muted)' }}>
              Intended meaning: <strong>{bugRound.meaning}</strong>
            </div>
            <div className="jp" style={{ fontSize: 24, fontWeight: 800, color: 'var(--danger)' }}>
              {bugRound.buggy}
            </div>
            {readingMode === 'beginner' && (
              <div className="romaji-text" style={{ fontSize: 13 }}>
                {capitalize(toRomaji(bugRound.buggy))}
              </div>
            )}
          </div>
          <div className="stack-sm">
            {bugRound.options.map((opt, idx) => {
              const isRight = idx === bugRound.correctIdx;
              return (
                <button
                  key={opt}
                  className={`btn ${
                    pickedBugOpt !== null
                      ? isRight
                        ? 'btn-tertiary'
                        : pickedBugOpt === idx
                          ? 'btn-danger'
                          : 'btn-outline'
                      : 'btn-outline'
                  }`}
                  style={{ padding: 14, justifyContent: 'flex-start' }}
                  onClick={() => {
                    if (pickedBugOpt !== null) return;
                    setPickedBugOpt(idx);
                    if (isRight) {
                      setBugScore((s) => s + 1);
                      onComplete();
                      speakJapanese(bugRound.fixed);
                    }
                  }}
                >
                  {opt}
                </button>
              );
            })}
          </div>
          {pickedBugOpt !== null && (
            <div className="row-between card-low">
              <div>
                <strong style={{ color: pickedBugOpt === bugRound.correctIdx ? 'var(--tertiary)' : 'var(--danger)' }}>
                  {pickedBugOpt === bugRound.correctIdx ? '✅ Fixed!' : 'Not quite!'}
                </strong>
                <div className="jp" style={{ fontWeight: 700, marginTop: 4 }}>{bugRound.fixed}</div>
                <div style={{ fontSize: 13 }}>{bugRound.why}</div>
              </div>
              <button
                className="btn btn-primary"
                onClick={() => {
                  setBugIdx((i) => i + 1);
                  setPickedBugOpt(null);
                }}
              >
                Next Bug →
              </button>
            </div>
          )}
        </div>
      ) : (
        <>
          <div className="card stack">
            <div className="row">
              {SAMPLE_PROMPTS.map((s) => (
                <button key={s.label} className="chip" onClick={() => setInput(s.text)}>
                  {s.label}: <code>{s.text}</code>
                </button>
              ))}
            </div>

            <div className="row">
              <input
                className="input"
                style={{ flex: 1 }}
                placeholder='Try "watashi wa neko ga suki desu" or "kafe _ koohii o nomimasu"'
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleCheck()}
              />
              <button
                className="btn btn-primary"
                disabled={isChecking || !input.trim()}
                onClick={handleCheck}
              >
                <Send size={15} /> {isChecking ? 'Checking…' : 'Check'}
              </button>
            </div>
          </div>

          {history.map((res) => (
            <div
              key={res.id}
              className="card stack-sm"
              style={{ borderColor: res.isCorrect ? 'var(--tertiary)' : 'var(--secondary)' }}
            >
              <div className="row-between">
                <div className="row">
                  <span className={`badge ${res.isCorrect ? 'badge-tertiary' : 'badge-secondary'}`}>
                    <CheckCircle2 size={13} />
                    {res.isCorrect ? 'Natural Japanese' : 'Suggested Correction'}
                  </span>
                  <span className="badge badge-muted">
                    {res.source === 'offline' ? 'Offline Rules' : res.source.toUpperCase()}
                  </span>
                </div>
                <button className="btn btn-outline" onClick={() => speakJapanese(res.correctedJapanese)}>
                  <Volume2 size={15} /> Listen
                </button>
              </div>

              <div style={{ fontSize: 12, color: 'var(--text-muted)' }}>Input: {res.originalInput}</div>
              <div className="jp" style={{ fontSize: 22, fontWeight: 800 }}>
                {res.correctedJapanese}
              </div>
              {readingMode === 'beginner' && (
                <div className="romaji-text">{res.correctedRomaji}</div>
              )}
              {res.englishMeaning && <div style={{ fontWeight: 600 }}>{res.englishMeaning}</div>}
              <div style={{ fontSize: 14 }}>💡 {res.shortWhy}</div>

              {res.recommendedParticles.length > 0 && (
                <div className="row">
                  {res.recommendedParticles.map((p) => (
                    <span key={p.particle} className="badge badge-primary">
                      <span className="jp">{p.particle}</span> ({p.romaji}) — {p.role}
                    </span>
                  ))}
                </div>
              )}
            </div>
          ))}
        </>
      )}
    </div>
  );
};
