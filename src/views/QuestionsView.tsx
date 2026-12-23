import React, { useState } from 'react';
import { ArrowLeft, CheckCircle2, Gamepad2, Volume2 } from 'lucide-react';
import { AiSettings, ReadingMode } from '../types/japanese';
import {
  MODAL_QUESTION_PATTERNS,
  QUESTION_MINIGAME_ROUNDS,
  WH_SLOT_SENTENCES,
  WH_WORD_REFERENCE,
  YES_NO_FLIP_EXAMPLES
} from '../data/questionsCurriculum';
import { speakJapanese } from '../services/speechService';
import { capitalize, toRomaji } from '../data/romajiConverter';
import { PracticeSandbox } from '../components/PracticeSandbox';
import { KuroMascot } from '../components/KuroMascot';

interface QuestionsViewProps {
  readingMode: ReadingMode;
  aiSettings: AiSettings;
  onBack: () => void;
  onComplete: () => void;
}

export const QuestionsView: React.FC<QuestionsViewProps> = ({
  readingMode,
  aiSettings,
  onBack,
  onComplete
}) => {
  const [tab, setTab] = useState<'yesno' | 'modals' | 'wh' | 'game'>('yesno');
  const [flipState, setFlipState] = useState<Record<string, 'statement' | 'question' | 'past'>>({});
  const [selectedWhId, setSelectedWhId] = useState(WH_SLOT_SENTENCES[0].id);
  const [activeChunkIdx, setActiveChunkIdx] = useState<number>(0);
  const [selectedWhWordIdx, setSelectedWhWordIdx] = useState<number>(1); // default to どこ (Where)
  const [selectedModalIdx, setSelectedModalIdx] = useState<number>(0);

  // Minigame state
  const [gameIdx, setGameIdx] = useState(0);
  const [pickedOpt, setPickedOpt] = useState<string | null>(null);
  const [score, setScore] = useState(0);

  const whSentence = WH_SLOT_SENTENCES.find((s) => s.id === selectedWhId) ?? WH_SLOT_SENTENCES[0];
  const activeReplacement = whSentence.chunks[activeChunkIdx]?.whReplacement;
  const gameRound = QUESTION_MINIGAME_ROUNDS[gameIdx % QUESTION_MINIGAME_ROUNDS.length];

  return (
    <div className="stack">
      <div className="row-between">
        <div className="row">
          <button className="btn btn-outline" onClick={onBack}>
            <ArrowLeft size={16} /> Back
          </button>
          <KuroMascot pose="standing" size={58} />
          <div>
            <h2 style={{ margin: 0, fontSize: 20 }}>Asking Questions (しつもんマスター)</h2>
            <div style={{ fontSize: 12, color: 'var(--text-muted)' }}>
              Do/Did, Modals, and all 8 WH-words (including Why どうして &amp; When いつ) + Question Minigame!
            </div>
          </div>
        </div>
        <button className="btn btn-tertiary" onClick={onComplete}>
          <CheckCircle2 size={15} /> Mark Practiced
        </button>
      </div>

      <div className="nav-tabs" style={{ width: 'fit-content', flexWrap: 'wrap' }}>
        <button className={`nav-tab ${tab === 'yesno' ? 'active' : ''}`} onClick={() => setTab('yesno')}>
          1. Yes/No (Do / Did → か)
        </button>
        <button className={`nav-tab ${tab === 'modals' ? 'active' : ''}`} onClick={() => setTab('modals')}>
          2. Modals (Can / May I / Must)
        </button>
        <button className={`nav-tab ${tab === 'wh' ? 'active' : ''}`} onClick={() => setTab('wh')}>
          3. WH-Words (Why / When / What…)
        </button>
        <button className={`nav-tab ${tab === 'game' ? 'active' : ''}`} onClick={() => setTab('game')}>
          <Gamepad2 size={14} /> Question Game
        </button>
      </div>

      {tab === 'yesno' && (
        <div className="stack">
          <div className="card-low">
            <strong>Rule 1: No &ldquo;Do / Does / Did&rdquo; in Japanese!</strong> Keep the exact
            same statement word order and drop <strong className="jp">か</strong> at the end:
          </div>

          <PracticeSandbox
            title="Practice Asking a Yes/No Question (Do / Does / Did → +か)"
            prompt="Type any Yes/No question in Romaji or Japanese ending with か (ka) — the grammar checker will verify your sentence and particles!"
            placeholder="e.g. sushi o tabemasu ka? or koohii o nomimashita ka?"
            expectedTokens={['か', 'ka']}
            targetLabel="か (ka)"
            exampleStarter="すし を たべます か？"
            readingMode={readingMode}
            aiSettings={aiSettings}
            onSuccess={onComplete}
          />

          <div className="grid-2">
            {YES_NO_FLIP_EXAMPLES.map((ex) => {
              const mode = flipState[ex.id] ?? 'statement';
              const jp =
                mode === 'statement'
                  ? ex.statementJp
                  : mode === 'question'
                    ? ex.questionJp
                    : ex.pastQuestionJp;
              const romaji =
                mode === 'statement'
                  ? ex.statementRomaji
                  : mode === 'question'
                    ? ex.questionRomaji
                    : ex.pastQuestionRomaji;
              const en =
                mode === 'statement'
                  ? ex.englishStatement
                  : mode === 'question'
                    ? ex.englishQuestion
                    : ex.englishPastQuestion;

              return (
                <div key={ex.id} className="card stack-sm">
                  <div className="row">
                    <button
                      className={`chip ${mode === 'statement' ? 'active' : ''}`}
                      onClick={() => setFlipState((s) => ({ ...s, [ex.id]: 'statement' }))}
                    >
                      Statement
                    </button>
                    <button
                      className={`chip ${mode === 'question' ? 'active' : ''}`}
                      onClick={() => {
                        setFlipState((s) => ({ ...s, [ex.id]: 'question' }));
                        speakJapanese(ex.questionJp);
                      }}
                    >
                      Do you…? (+か)
                    </button>
                    <button
                      className={`chip ${mode === 'past' ? 'active' : ''}`}
                      onClick={() => {
                        setFlipState((s) => ({ ...s, [ex.id]: 'past' }));
                        speakJapanese(ex.pastQuestionJp);
                      }}
                    >
                      Did you…?
                    </button>
                  </div>

                  <div className="row-between" style={{ marginTop: 4 }}>
                    <div>
                      <div className="jp" style={{ fontSize: 22, fontWeight: 800 }}>
                        {jp}
                      </div>
                      {readingMode === 'beginner' && <div className="romaji-text">{romaji}</div>}
                      <div style={{ fontSize: 15, fontWeight: 600, marginTop: 2 }}>{en}</div>
                    </div>
                    <button className="btn btn-outline" onClick={() => speakJapanese(jp)}>
                      <Volume2 size={16} />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {tab === 'modals' && (
        <div className="stack">
          <div className="card-low">
            <strong>Rule 2: Modals snap onto the END of the verb, then add か.</strong>
          </div>

          <PracticeSandbox
            title={`Practice Asking: "${MODAL_QUESTION_PATTERNS[selectedModalIdx].englishModal}"`}
            prompt={`Click any modal card below to switch target, then type your own modal question using ${MODAL_QUESTION_PATTERNS[selectedModalIdx].japaneseEnding}:`}
            placeholder={`e.g. ${MODAL_QUESTION_PATTERNS[selectedModalIdx].exampleRomaji}`}
            expectedTokens={['か', 'ka']}
            targetLabel={`${MODAL_QUESTION_PATTERNS[selectedModalIdx].japaneseEnding}`}
            exampleStarter={MODAL_QUESTION_PATTERNS[selectedModalIdx].exampleJp}
            readingMode={readingMode}
            aiSettings={aiSettings}
            onSuccess={onComplete}
          />

          <div className="grid-2">
            {MODAL_QUESTION_PATTERNS.map((m, idx) => (
              <div
                key={m.id}
                className="card stack-sm card-clickable"
                style={{
                  borderColor: idx === selectedModalIdx ? 'var(--primary)' : 'var(--border)'
                }}
                onClick={() => setSelectedModalIdx(idx)}
              >
                <div className="row-between">
                  <span className="badge badge-secondary">{m.englishModal}</span>
                  <button className="btn btn-ghost" onClick={() => speakJapanese(m.exampleJp)}>
                    <Volume2 size={16} /> Hear
                  </button>
                </div>
                <div className="jp" style={{ fontSize: 18, fontWeight: 800, color: 'var(--primary)' }}>
                  {m.japaneseEnding}
                </div>
                {readingMode === 'beginner' && (
                  <div style={{ fontSize: 12, color: 'var(--text-muted)' }}>{m.romajiEnding}</div>
                )}
                <div className="card-low stack-sm" style={{ padding: 12 }}>
                  <div style={{ fontSize: 12, fontWeight: 700 }}>{m.formula}</div>
                  <div className="jp" style={{ fontSize: 17, fontWeight: 700 }}>
                    {m.exampleJp}
                  </div>
                  {readingMode === 'beginner' && <div className="romaji-text">{m.exampleRomaji}</div>}
                  <div style={{ fontSize: 14 }}>{m.exampleEn}</div>
                </div>
                <div style={{ fontSize: 12, color: 'var(--text-muted)' }}>💡 {m.tip}</div>
              </div>
            ))}
          </div>
        </div>
      )}

      {tab === 'wh' && (
        <div className="stack">
          <div className="card-low">
            <strong>All 8 WH-Question Words</strong> — click any WH-word below (like{' '}
            <strong>どこ / doko</strong>, <strong>いつ / itsu</strong>, or{' '}
            <strong>どうして / doushite</strong>) to practice typing your own question with it!
          </div>

          <PracticeSandbox
            title={`Practice Typing a Question with ${WH_WORD_REFERENCE[selectedWhWordIdx].japanese} (${WH_WORD_REFERENCE[selectedWhWordIdx].english})`}
            prompt={`Write any question using ${WH_WORD_REFERENCE[selectedWhWordIdx].japanese} (${WH_WORD_REFERENCE[selectedWhWordIdx].romaji}) and end with か (ka):`}
            placeholder={`e.g. ${WH_WORD_REFERENCE[selectedWhWordIdx].exampleRomaji}`}
            expectedTokens={[
              ...WH_WORD_REFERENCE[selectedWhWordIdx].japanese.split('/').map((s) => s.replace('〜', '').trim()),
              ...WH_WORD_REFERENCE[selectedWhWordIdx].romaji.split('/').map((s) => s.replace('-', '').trim())
            ]}
            targetLabel={`${WH_WORD_REFERENCE[selectedWhWordIdx].japanese} (${WH_WORD_REFERENCE[selectedWhWordIdx].romaji})`}
            exampleStarter={WH_WORD_REFERENCE[selectedWhWordIdx].exampleJp}
            readingMode={readingMode}
            aiSettings={aiSettings}
            onSuccess={onComplete}
          />

          <div className="grid-2">
            {WH_WORD_REFERENCE.map((w, idx) => (
              <div
                key={w.english}
                className="card stack-sm card-clickable"
                style={{
                  borderColor: idx === selectedWhWordIdx ? 'var(--primary)' : 'var(--border)'
                }}
                onClick={() => {
                  setSelectedWhWordIdx(idx);
                  speakJapanese(w.exampleJp);
                }}
              >
                <div className="row-between">
                  <div className="row">
                    <span className="badge badge-primary">{w.english}</span>
                    <strong className="jp" style={{ fontSize: 20 }}>
                      {w.japanese}
                    </strong>
                    {readingMode === 'beginner' && <span className="romaji-text">{w.romaji}</span>}
                  </div>
                  <Volume2 size={15} />
                </div>
                <div className="jp" style={{ fontWeight: 700 }}>{w.exampleJp}</div>
                {readingMode === 'beginner' && (
                  <div style={{ fontSize: 12, color: 'var(--primary)' }}>{w.exampleRomaji}</div>
                )}
                <div style={{ fontSize: 13 }}>{w.exampleEn}</div>
                <div style={{ fontSize: 12, color: 'var(--text-muted)' }}>💡 {w.tip}</div>
              </div>
            ))}
          </div>

          {/* Interactive WH Slot-Replacer */}
          <div className="card stack">
            <strong>Interactive WH Slot-Replacer (Tap any chunk!)</strong>
            <div className="row">
              {WH_SLOT_SENTENCES.map((s) => (
                <button
                  key={s.id}
                  className={`chip ${s.id === whSentence.id ? 'active' : ''}`}
                  onClick={() => {
                    setSelectedWhId(s.id);
                    setActiveChunkIdx(0);
                  }}
                >
                  {s.baseEnglish}
                </button>
              ))}
            </div>

            <div className="row">
              {whSentence.chunks.map((chunk, idx) => {
                const replaceable = Boolean(chunk.whReplacement);
                const isActive = idx === activeChunkIdx && replaceable;
                return (
                  <button
                    key={`${chunk.text}_${idx}`}
                    disabled={!replaceable}
                    onClick={() => {
                      setActiveChunkIdx(idx);
                      if (chunk.whReplacement) speakJapanese(chunk.whReplacement.resultJp);
                    }}
                    className={`btn ${isActive ? 'btn-primary' : 'btn-outline'}`}
                    style={{ flexDirection: 'column', gap: 2, padding: '10px 14px' }}
                  >
                    <span className="jp" style={{ fontSize: 18 }}>
                      {isActive && chunk.whReplacement ? chunk.whReplacement.whJp : chunk.text}
                    </span>
                    <span style={{ fontSize: 11, opacity: 0.8 }}>{chunk.role}</span>
                  </button>
                );
              })}
            </div>

            {activeReplacement && (
              <div className="card-low stack-sm" style={{ borderColor: 'var(--primary)' }}>
                <div className="row-between">
                  <span className="badge badge-primary">Generated WH-Question</span>
                  <button
                    className="btn btn-primary"
                    onClick={() => speakJapanese(activeReplacement.resultJp)}
                  >
                    <Volume2 size={15} /> Listen
                  </button>
                </div>
                <div className="jp" style={{ fontSize: 22, fontWeight: 800 }}>
                  {activeReplacement.resultJp}
                </div>
                {readingMode === 'beginner' && (
                  <div className="romaji-text">{activeReplacement.resultRomaji}</div>
                )}
                <div style={{ fontSize: 16, fontWeight: 600 }}>{activeReplacement.englishQuestion}</div>
                <div style={{ fontSize: 13, color: 'var(--text-muted)' }}>
                  💡 {activeReplacement.note}
                </div>
              </div>
            )}
          </div>
        </div>
      )}

      {tab === 'game' && (
        <div className="card stack" style={{ maxWidth: 620, margin: '0 auto', width: '100%' }}>
          <div className="row-between">
            <span className="badge badge-primary">Score: {score}</span>
            <span className="badge badge-secondary">{gameRound.category}</span>
          </div>
          <div className="card-low" style={{ padding: 18, textAlign: 'center' }}>
            <div style={{ fontSize: 12, color: 'var(--text-muted)' }}>How do you ask in Japanese?</div>
            <div style={{ fontSize: 22, fontWeight: 800, marginTop: 4 }}>
              &ldquo;{gameRound.englishPrompt}&rdquo;
            </div>
          </div>
          <div className="stack-sm">
            {gameRound.options.map((opt) => {
              const isRight = opt === gameRound.correctJp;
              const isPicked = pickedOpt === opt;
              return (
                <button
                  key={opt}
                  className={`btn jp ${
                    pickedOpt
                      ? isRight
                        ? 'btn-tertiary'
                        : isPicked
                          ? 'btn-danger'
                          : 'btn-outline'
                      : 'btn-outline'
                  }`}
                  style={{ padding: 14, flexDirection: 'column', alignItems: 'flex-start', gap: 2 }}
                  onClick={() => {
                    if (pickedOpt) return;
                    setPickedOpt(opt);
                    if (isRight) {
                      setScore((s) => s + 1);
                      onComplete();
                      speakJapanese(opt);
                    }
                  }}
                >
                  <span className="jp" style={{ fontSize: 16, fontWeight: 700 }}>{opt}</span>
                  {readingMode === 'beginner' && (
                    <span style={{ fontSize: 12, opacity: 0.85 }}>{capitalize(toRomaji(opt))}</span>
                  )}
                </button>
              );
            })}
          </div>
          {pickedOpt && (
            <div className="row-between card-low">
              <div>
                <strong style={{ color: pickedOpt === gameRound.correctJp ? 'var(--tertiary)' : 'var(--danger)' }}>
                  {pickedOpt === gameRound.correctJp ? '✅ Spot on!' : 'Not quite!'}
                </strong>
                <div style={{ fontSize: 13 }}>{gameRound.tip}</div>
                {readingMode === 'beginner' && (
                  <div className="romaji-text" style={{ fontSize: 12 }}>{gameRound.correctRomaji}</div>
                )}
              </div>
              <button
                className="btn btn-primary"
                onClick={() => {
                  setGameIdx((i) => i + 1);
                  setPickedOpt(null);
                }}
              >
                Next →
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  );
};
