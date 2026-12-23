import React, { useMemo, useState } from 'react';
import {
  ArrowLeft,
  BookmarkPlus,
  CheckCircle2,
  Gamepad2,
  MessageCircle,
  RefreshCw,
  Volume2
} from 'lucide-react';
import { AiSettings, DailyVerb, ReadingMode, VerbSpace } from '../types/japanese';
import { JAPANESE_PRONOUNS, VERB_CURRICULUM, VERB_SPACES } from '../data/verbCurriculum';
import { toRomaji } from '../data/romajiConverter';
import { speakJapanese } from '../services/speechService';
import { generateFiveVerbsForSpaceWithAi } from '../services/tutorService';
import { PracticeSandbox } from '../components/PracticeSandbox';
import { KuroMascot } from '../components/KuroMascot';

interface VerbsViewProps {
  readingMode: ReadingMode;
  aiSettings: AiSettings;
  onBack: () => void;
  onComplete: () => void;
  onAddSrs: (verb: DailyVerb) => void;
  onOpenDialogueScenario: (scenarioId: string) => void;
}

export const VerbsView: React.FC<VerbsViewProps> = ({
  readingMode,
  aiSettings,
  onBack,
  onComplete,
  onAddSrs,
  onOpenDialogueScenario
}) => {
  const [space, setSpace] = useState<VerbSpace>('ESSENTIALS');
  const [viewMode, setViewMode] = useState<'learn' | 'pronouns' | 'game'>('learn');
  const [pageOffset, setPageOffset] = useState<Record<string, number>>({});
  const [customSpaceVerbs, setCustomSpaceVerbs] = useState<Record<string, DailyVerb[]>>({});
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [refreshNote, setRefreshNote] = useState<string | null>(null);

  // Pronoun conjugation demo state
  const [selectedPronounIdx, setSelectedPronounIdx] = useState(0);
  const [selectedTense, setSelectedTense] = useState<'present' | 'negative' | 'past' | 'want'>('present');

  // Minigame state
  const [gameRound, setGameRound] = useState(0);
  const [gameScore, setGameScore] = useState(0);
  const [gameFeedback, setGameFeedback] = useState<'correct' | 'wrong' | null>(null);

  const spaceMeta = VERB_SPACES.find((s) => s.id === space)!;
  const builtInPool = VERB_CURRICULUM.filter((v) => v.space === space);
  const extraPool = customSpaceVerbs[space] ?? [];
  const fullPool = [...extraPool, ...builtInPool];
  const offset = (pageOffset[space] ?? 0) % Math.max(1, fullPool.length);

  // Always show a full set of 5 verbs!
  const visibleVerbs = useMemo(() => {
    const out: DailyVerb[] = [];
    for (let i = 0; i < Math.min(5, fullPool.length); i++) {
      out.push(fullPool[(offset + i) % fullPool.length]);
    }
    return out;
  }, [fullPool, offset]);

  const [selectedVerbId, setSelectedVerbId] = useState<string>(visibleVerbs[0]?.id ?? '');
  const verb = visibleVerbs.find((v) => v.id === selectedVerbId) ?? visibleVerbs[0];

  const handleSpaceChange = (next: VerbSpace) => {
    setSpace(next);
    setRefreshNote(null);
    setGameFeedback(null);
  };

  const handleRefreshFive = async () => {
    setRefreshNote(null);
    // If AI is enabled, try generating 5 brand-new verbs for this exact topic!
    if (aiSettings.mode !== 'offline') {
      setIsRefreshing(true);
      try {
        const aiVerbs = await generateFiveVerbsForSpaceWithAi(
          aiSettings,
          space,
          spaceMeta.label,
          spaceMeta.dialogueId ?? 'free_tutor',
          fullPool.map((v) => v.hiragana)
        );
        if (aiVerbs.length > 0) {
          setCustomSpaceVerbs((prev) => ({
            ...prev,
            [space]: [...aiVerbs, ...(prev[space] ?? [])]
          }));
          setPageOffset((prev) => ({ ...prev, [space]: 0 }));
          setSelectedVerbId(aiVerbs[0].id);
          setRefreshNote(`Generated ${aiVerbs.length} brand-new ${spaceMeta.label} verbs with AI!`);
          setIsRefreshing(false);
          return;
        }
      } catch {
        // fallback cleanly to rotating curated offline verbs
      } finally {
        setIsRefreshing(false);
      }
    }

    // Rotate cleanly to the next batch of 5 curated verbs for this exact topic
    const nextOffset = ((pageOffset[space] ?? 0) + 5) % fullPool.length;
    setPageOffset((prev) => ({ ...prev, [space]: nextOffset }));
    setSelectedVerbId(fullPool[nextOffset]?.id ?? '');
    setRefreshNote(`Loaded 5 fresh ${spaceMeta.label} verbs! (Enable Local WebGPU or Gemini AI for unlimited new sets.)`);
  };

  // Minigame question generator from current 5 verbs
  const quizData = useMemo(() => {
    const v = visibleVerbs[gameRound % visibleVerbs.length];
    if (!v) return null;
    const modes: Array<{
      prompt: string;
      answer: string;
      distractors: string[];
    }> = [
      {
        prompt: `What is the polite NEGATIVE ("don't ${v.meaning.replace(/^to /, '')}") of ${v.hiragana}?`,
        answer: v.conjugation.politeNegativeHiragana,
        distractors: [
          v.conjugation.politePresentHiragana,
          v.conjugation.politePastHiragana,
          v.conjugation.teFormHiragana
        ]
      },
      {
        prompt: `What is the polite PAST ("did ${v.meaning.replace(/^to /, '')}") of ${v.hiragana}?`,
        answer: v.conjugation.politePastHiragana,
        distractors: [
          v.conjugation.politePresentHiragana,
          v.conjugation.politeNegativeHiragana,
          v.conjugation.wantToHiragana
        ]
      },
      {
        prompt: `What is the TE-FORM (〜て) of ${v.hiragana} (${v.meaning})?`,
        answer: v.conjugation.teFormHiragana,
        distractors: [
          v.conjugation.politePresentHiragana,
          v.conjugation.politePastHiragana,
          v.conjugation.wantToHiragana
        ]
      },
      {
        prompt: `How do you say "${JAPANESE_PRONOUNS[gameRound % JAPANESE_PRONOUNS.length].english.split('/')[0].trim()} ${v.meaning.replace(/^to /, '')}"?`,
        answer: `${JAPANESE_PRONOUNS[gameRound % JAPANESE_PRONOUNS.length].japanese} は ${v.conjugation.politePresentHiragana}`,
        distractors: [
          `${JAPANESE_PRONOUNS[gameRound % JAPANESE_PRONOUNS.length].japanese} を ${v.conjugation.politePresentHiragana}`,
          `${JAPANESE_PRONOUNS[gameRound % JAPANESE_PRONOUNS.length].japanese} は ${v.conjugation.politeNegativeHiragana}`,
          `${JAPANESE_PRONOUNS[gameRound % JAPANESE_PRONOUNS.length].japanese} に ${v.conjugation.politePastHiragana}`
        ]
      }
    ];
    const picked = modes[gameRound % modes.length];
    const options = Array.from(new Set([picked.answer, ...picked.distractors])).sort(
      () => Math.random() - 0.5
    );
    return { verb: v, ...picked, options };
  }, [visibleVerbs, gameRound]);

  const activePronoun = JAPANESE_PRONOUNS[selectedPronounIdx];

  const buildPronounSentence = (
    p: (typeof JAPANESE_PRONOUNS)[number],
    v: DailyVerb,
    tense: 'present' | 'negative' | 'past' | 'want'
  ): { jp: string; romaji: string; english: string; label: string } => {
    const subj = p.english.split('/')[0].trim();
    const isThirdSing = subj === 'he' || subj === 'she';
    const isI = subj === 'I';
    const baseVerb = v.meaning.replace(/^to\s+/i, '').split('/')[0].trim();

    // Handle copula & existence/ability verbs naturally so sentences are never incomplete (no "わたし は です")
    if (v.id === 'ess_desu') {
      if (tense === 'present') {
        const be = isI ? 'am' : isThirdSing ? 'is' : 'are';
        return {
          jp: `${p.japanese} は がくせい です。`,
          romaji: `${p.romaji} wa gakusei desu.`,
          english: `${subj} ${be} a student.`,
          label: 'Present'
        };
      }
      if (tense === 'negative') {
        const be = isI ? 'am not' : isThirdSing ? 'is not' : 'are not';
        return {
          jp: `${p.japanese} は がくせい じゃありません。`,
          romaji: `${p.romaji} wa gakusei ja arimasen.`,
          english: `${subj} ${be} a student.`,
          label: 'Negative'
        };
      }
      if (tense === 'past') {
        const be = isI || isThirdSing ? 'was' : 'were';
        return {
          jp: `${p.japanese} は がくせい でした。`,
          romaji: `${p.romaji} wa gakusei deshita.`,
          english: `${subj} ${be} a student.`,
          label: 'Past'
        };
      }
      const want = isThirdSing ? 'wants to become' : 'want to become';
      return {
        jp: `${p.japanese} は せんせい に なりたい です。`,
        romaji: `${p.romaji} wa sensei ni naritai desu.`,
        english: `${subj} ${want} a teacher.`,
        label: 'Want to'
      };
    }

    const middleObj =
      v.id === 'ess_aru'
        ? { jp: 'かぎ が ', ro: 'kagi ga ', enObj: ' a key' }
        : v.id === 'ess_iru'
          ? { jp: 'ねこ が ', ro: 'neko ga ', enObj: ' a cat' }
          : v.id === 'ess_dekiru'
            ? { jp: 'にほんご が ', ro: 'nihongo ga ', enObj: ' Japanese' }
            : { jp: '', ro: '', enObj: '' };

    if (tense === 'present') {
      const enVerb =
        v.id === 'ess_aru' || v.id === 'ess_iru'
          ? isThirdSing
            ? 'has'
            : 'have'
          : v.id === 'ess_dekiru'
            ? 'can speak'
            : isThirdSing
              ? `${baseVerb}s`
              : baseVerb;
      return {
        jp: `${p.japanese} は ${middleObj.jp}${v.conjugation.politePresentHiragana}。`,
        romaji: `${p.romaji} wa ${middleObj.ro}${v.conjugation.politePresentRomaji}.`,
        english: `${subj} ${enVerb}${middleObj.enObj}.`,
        label: 'Present'
      };
    }
    if (tense === 'negative') {
      const enNeg =
        v.id === 'ess_dekiru'
          ? 'cannot speak'
          : v.id === 'ess_aru' || v.id === 'ess_iru'
            ? isThirdSing
              ? "doesn't have"
              : "don't have"
            : isThirdSing
              ? `doesn't ${baseVerb}`
              : `don't ${baseVerb}`;
      return {
        jp: `${p.japanese} は ${middleObj.jp}${v.conjugation.politeNegativeHiragana}。`,
        romaji: `${p.romaji} wa ${middleObj.ro}${v.conjugation.politeNegativeRomaji}.`,
        english: `${subj} ${enNeg}${middleObj.enObj}.`,
        label: 'Negative'
      };
    }
    if (tense === 'past') {
      const enPast =
        v.id === 'ess_dekiru'
          ? 'could speak'
          : v.id === 'ess_aru' || v.id === 'ess_iru'
            ? 'had'
            : `did ${baseVerb}`;
      return {
        jp: `${p.japanese} は ${middleObj.jp}${v.conjugation.politePastHiragana}。`,
        romaji: `${p.romaji} wa ${middleObj.ro}${v.conjugation.politePastRomaji}.`,
        english: `${subj} ${enPast}${middleObj.enObj}.`,
        label: 'Past'
      };
    }
    const enWant = isThirdSing ? `wants to ${baseVerb}` : `want to ${baseVerb}`;
    return {
      jp: `${p.japanese} は ${middleObj.jp}${v.conjugation.wantToHiragana} です。`,
      romaji: `${p.romaji} wa ${middleObj.ro}${v.conjugation.wantToRomaji} desu.`,
      english: `${subj} ${enWant}${middleObj.enObj}.`,
      label: 'Want to'
    };
  };

  const activePronounSentence = verb
    ? buildPronounSentence(activePronoun, verb, selectedTense)
    : null;

  return (
    <div className="stack">
      <div className="row-between">
        <div className="row">
          <button className="btn btn-outline" onClick={onBack}>
            <ArrowLeft size={16} /> Back
          </button>
          <KuroMascot pose="walking" size={50} />
          <div>
            <h2 style={{ margin: 0, fontSize: 20 }}>5 Verbs a Day + Pronouns &amp; Conjugations</h2>
            <div style={{ fontSize: 12, color: 'var(--text-muted)' }}>
              Always 5 verbs per topic, interactive Refresh button, pronoun conjugation table, and minigame.
            </div>
          </div>
        </div>
        <div className="nav-tabs">
          <button className={`nav-tab ${viewMode === 'learn' ? 'active' : ''}`} onClick={() => setViewMode('learn')}>
            5 Verbs
          </button>
          <button className={`nav-tab ${viewMode === 'pronouns' ? 'active' : ''}`} onClick={() => setViewMode('pronouns')}>
            Pronouns &amp; Conjugation
          </button>
          <button className={`nav-tab ${viewMode === 'game' ? 'active' : ''}`} onClick={() => setViewMode('game')}>
            <Gamepad2 size={14} /> Verb Game
          </button>
        </div>
      </div>

      {/* Space Selector + Refresh 5 New Verbs */}
      <div className="row-between">
        <div className="row">
          {VERB_SPACES.map((s) => (
            <button
              key={s.id}
              className={`chip ${space === s.id ? 'active' : ''}`}
              onClick={() => handleSpaceChange(s.id)}
            >
              {s.emoji} {s.label}
            </button>
          ))}
        </div>
        <div className="row">
          <button className="btn btn-primary" onClick={handleRefreshFive} disabled={isRefreshing}>
            <RefreshCw size={15} /> {isRefreshing ? 'Loading 5…' : `Refresh 5 New ${spaceMeta.label} Verbs`}
          </button>
          {spaceMeta.dialogueId && (
            <button
              className="btn btn-secondary"
              onClick={() => onOpenDialogueScenario(spaceMeta.dialogueId!)}
            >
              <MessageCircle size={15} /> Dialogue →
            </button>
          )}
        </div>
      </div>

      {refreshNote && (
        <div className="card-low" style={{ padding: '10px 14px', fontSize: 13, borderColor: 'var(--primary)' }}>
          ✨ {refreshNote}
        </div>
      )}

      {/* 5 Verb Pills */}
      <div className="row">
        {visibleVerbs.map((v, i) => (
          <button
            key={v.id}
            className={`btn ${verb?.id === v.id ? 'btn-primary' : 'btn-outline'}`}
            onClick={() => {
              setSelectedVerbId(v.id);
              speakJapanese(v.conjugation.politePresentHiragana);
            }}
          >
            <span>{i + 1}.</span> <span className="jp">{v.hiragana}</span> · {v.meaning}
          </button>
        ))}
      </div>

      {viewMode === 'learn' && verb && (
        <div className="stack">
          <PracticeSandbox
            title={`Practice Writing a Sentence with ${verb.hiragana} (${verb.meaning})`}
            prompt={`Type your own sentence or question using ${verb.conjugation.politePresentHiragana} (${verb.conjugation.politePresentRomaji}) in Romaji or Japanese:`}
            placeholder={`e.g. ${verb.grammarFormula.exampleRomaji}`}
            expectedTokens={[
              verb.hiragana,
              verb.romaji,
              verb.conjugation.politePresentHiragana,
              verb.conjugation.politePresentRomaji,
              verb.conjugation.politeNegativeHiragana,
              verb.conjugation.politePastHiragana,
              verb.conjugation.teFormHiragana
            ]}
            targetLabel={`${verb.hiragana} / ${verb.conjugation.politePresentHiragana}`}
            exampleStarter={verb.grammarFormula.exampleHiragana}
            readingMode={readingMode}
            aiSettings={aiSettings}
            onSuccess={onComplete}
          />

          <div className="grid-2" style={{ alignItems: 'start' }}>
          <div className="card stack">
            <div className="row-between">
              <div>
                <span className="badge badge-primary">{verb.groupLabel}</span>
                <div className="jp" style={{ fontSize: 30, fontWeight: 800, marginTop: 4 }}>
                  {verb.hiragana}
                </div>
                {readingMode === 'beginner' && <div className="romaji-text">{verb.romaji}</div>}
                <div style={{ fontSize: 16, fontWeight: 600 }}>{verb.meaning}</div>
              </div>
              <div className="row">
                <button
                  className="btn btn-outline"
                  onClick={() => speakJapanese(verb.conjugation.politePresentHiragana)}
                >
                  <Volume2 size={16} /> Hear
                </button>
                <button className="btn btn-primary" onClick={() => onAddSrs(verb)}>
                  <BookmarkPlus size={15} /> Review
                </button>
              </div>
            </div>

            <div className="stack-sm">
              <strong style={{ fontSize: 13 }}>All Core Conjugations</strong>
              {[
                ['Dictionary (Plain)', verb.conjugation.dictionaryHiragana, verb.conjugation.dictionaryRomaji],
                ['Polite Present (〜ます)', verb.conjugation.politePresentHiragana, verb.conjugation.politePresentRomaji],
                ['Polite Negative (〜ません)', verb.conjugation.politeNegativeHiragana, verb.conjugation.politeNegativeRomaji],
                ['Polite Past (〜ました)', verb.conjugation.politePastHiragana, verb.conjugation.politePastRomaji],
                ['Te-Form (〜て)', verb.conjugation.teFormHiragana, verb.conjugation.teFormRomaji],
                ['Want To (〜たい)', verb.conjugation.wantToHiragana, verb.conjugation.wantToRomaji]
              ].map(([label, jp, rom]) => (
                <div key={label} className="card-low row-between" style={{ padding: '8px 12px' }}>
                  <div>
                    <div style={{ fontSize: 11, color: 'var(--text-muted)' }}>{label}</div>
                    <div className="jp" style={{ fontWeight: 700, fontSize: 16 }}>
                      {jp}
                    </div>
                    {readingMode === 'beginner' && (
                      <div style={{ fontSize: 12, color: 'var(--primary)' }}>{rom}</div>
                    )}
                  </div>
                  <button className="btn btn-ghost" onClick={() => speakJapanese(jp)}>
                    <Volume2 size={15} />
                  </button>
                </div>
              ))}
            </div>
          </div>

          <div className="stack">
            <div className="card stack-sm">
              <strong style={{ fontSize: 14 }}>Grammar Pattern</strong>
              <div className="badge badge-secondary" style={{ width: 'fit-content', fontSize: 13 }}>
                {verb.grammarFormula.formula}
              </div>
              <div style={{ fontSize: 13, color: 'var(--text-muted)' }}>
                {verb.grammarFormula.explanation}
              </div>
              <div className="card-low row-between">
                <div>
                  <div className="jp" style={{ fontWeight: 700, fontSize: 17 }}>
                    {verb.grammarFormula.exampleHiragana}
                  </div>
                  {readingMode === 'beginner' && (
                    <div className="romaji-text">{verb.grammarFormula.exampleRomaji}</div>
                  )}
                  <div style={{ fontSize: 13 }}>{verb.grammarFormula.exampleEnglish}</div>
                </div>
                <button
                  className="btn btn-ghost"
                  onClick={() => speakJapanese(verb.grammarFormula.exampleHiragana)}
                >
                  <Volume2 size={16} />
                </button>
              </div>
            </div>

            <div className="card stack-sm">
              <strong style={{ fontSize: 14 }}>
                Ask Questions With This Verb (What · Where · When · Who · Why)
              </strong>
              {verb.whQuestions.map((q) => (
                <div key={q.englishWh} className="card-low row-between" style={{ padding: '9px 12px' }}>
                  <div>
                    <span className="badge badge-primary">
                      {q.englishWh} ({q.japaneseWh})
                    </span>
                    <div className="jp" style={{ fontWeight: 700, marginTop: 4 }}>
                      {q.sampleHiragana}
                    </div>
                    {readingMode === 'beginner' && (
                      <div style={{ fontSize: 12, color: 'var(--primary)' }}>{q.sampleRomaji}</div>
                    )}
                    <div style={{ fontSize: 12, color: 'var(--text-muted)' }}>{q.sampleEnglish}</div>
                  </div>
                  <button className="btn btn-ghost" onClick={() => speakJapanese(q.sampleHiragana)}>
                    <Volume2 size={15} />
                  </button>
                </div>
              ))}
            </div>
          </div>
          </div>
        </div>
      )}

      {viewMode === 'pronouns' && verb && activePronounSentence && (
        <div className="stack">
          <div className="card-low">
            <strong>Good news about Japanese conjugations!</strong> Unlike English (am/is/are, eat/eats),{' '}
            <strong>Japanese verbs NEVER change by pronoun</strong> (I / You / He / She / We / They
            all use the exact same verb ending!). Tap any pronoun, tense, or table row below to hear it:
          </div>

          <div className="grid-2" style={{ alignItems: 'start' }}>
            <div className="card stack-sm">
              <strong>Japanese Pronouns (だいめいし)</strong>
              {JAPANESE_PRONOUNS.map((p, idx) => {
                const rowSentence = buildPronounSentence(p, verb, selectedTense);
                return (
                  <div
                    key={p.japanese}
                    className="card-low card-clickable row-between"
                    style={{
                      padding: '10px 12px',
                      borderColor: idx === selectedPronounIdx ? 'var(--primary)' : 'var(--border)'
                    }}
                    onClick={() => {
                      setSelectedPronounIdx(idx);
                      speakJapanese(rowSentence.jp);
                    }}
                  >
                    <div>
                      <div className="row" style={{ gap: 8 }}>
                        <strong className="jp" style={{ fontSize: 18 }}>{p.japanese}</strong>
                        {readingMode === 'beginner' && <span className="romaji-text">{p.romaji}</span>}
                        <strong>= {p.english}</strong>
                      </div>
                      <div style={{ fontSize: 11, color: 'var(--text-muted)' }}>{p.note}</div>
                    </div>
                    <Volume2 size={15} />
                  </div>
                );
              })}
            </div>

            <div className="card stack">
              <strong>
                Conjugation by Pronoun — <span className="jp">{verb.hiragana}</span>{' '}
                {readingMode === 'beginner' && (
                  <span className="romaji-text">({verb.romaji})</span>
                )}{' '}
                · {verb.meaning}
              </strong>
              <div className="row">
                {(['present', 'negative', 'past', 'want'] as const).map((t) => (
                  <button
                    key={t}
                    className={`chip ${selectedTense === t ? 'active' : ''}`}
                    onClick={() => setSelectedTense(t)}
                  >
                    {t === 'present' ? 'Present' : t === 'negative' ? 'Negative' : t === 'past' ? 'Past' : 'Want to'}
                  </button>
                ))}
              </div>

              <div className="card-low stack-sm" style={{ borderColor: 'var(--primary)' }}>
                <div className="row-between">
                  <span className="badge badge-primary">
                    {activePronoun.english} · {activePronounSentence.label}
                  </span>
                  <button
                    className="btn btn-primary"
                    onClick={() => speakJapanese(activePronounSentence.jp)}
                  >
                    <Volume2 size={15} /> Listen
                  </button>
                </div>
                <div className="jp" style={{ fontSize: 24, fontWeight: 800 }}>
                  {activePronounSentence.jp}
                </div>
                {readingMode === 'beginner' && (
                  <div className="romaji-text">{activePronounSentence.romaji}</div>
                )}
                <div style={{ fontSize: 15, fontWeight: 600 }}>
                  {activePronounSentence.english}
                </div>
              </div>

              <div className="stack-sm">
                <strong style={{ fontSize: 13 }}>
                  Full Pronoun Table (English changes — Japanese verb stays identical!)
                </strong>
                {JAPANESE_PRONOUNS.map((p, idx) => {
                  const rowSentence = buildPronounSentence(p, verb, selectedTense);
                  return (
                    <div
                      key={p.japanese}
                      className="row-between card-clickable"
                      style={{
                        fontSize: 13,
                        padding: '8px 10px',
                        borderRadius: 10,
                        background:
                          idx === selectedPronounIdx ? 'var(--surface-low)' : 'transparent',
                        borderBottom: '1px solid var(--border)'
                      }}
                      onClick={() => {
                        setSelectedPronounIdx(idx);
                        speakJapanese(rowSentence.jp);
                      }}
                    >
                      <div>
                        <div style={{ fontWeight: 700 }}>{rowSentence.english}</div>
                        <div style={{ fontSize: 11, color: 'var(--text-muted)' }}>
                          {p.english}
                        </div>
                      </div>
                      <div style={{ textAlign: 'right' }}>
                        <div className="jp" style={{ fontWeight: 700, fontSize: 15 }}>
                          {rowSentence.jp}
                        </div>
                        {readingMode === 'beginner' && (
                          <div className="romaji-text" style={{ fontSize: 12 }}>
                            {rowSentence.romaji}
                          </div>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      )}

      {viewMode === 'game' && quizData && (
        <div className="card stack" style={{ maxWidth: 580, margin: '0 auto', width: '100%' }}>
          <div className="row-between">
            <span className="badge badge-primary">Score: {gameScore}</span>
            <span className="badge badge-muted">{spaceMeta.label} Verb Minigame</span>
          </div>
          <div className="card-low stack-sm" style={{ padding: 18 }}>
            <div style={{ fontSize: 18, fontWeight: 800 }}>{quizData.prompt}</div>
            {readingMode === 'beginner' && (
              <div className="romaji-text" style={{ fontSize: 13 }}>
                {quizData.verb.hiragana} ({quizData.verb.romaji})
              </div>
            )}
          </div>
          <div className="grid-2">
            {quizData.options.map((opt) => (
              <button
                key={opt}
                className="btn btn-outline"
                style={{ padding: 14, flexDirection: 'column', gap: 2 }}
                onClick={() => {
                  const ok = opt === quizData.answer;
                  setGameFeedback(ok ? 'correct' : 'wrong');
                  if (ok) {
                    setGameScore((s) => s + 1);
                    onComplete();
                    speakJapanese(opt);
                  }
                }}
              >
                <span className="jp" style={{ fontSize: 17, fontWeight: 700 }}>{opt}</span>
                {readingMode === 'beginner' && (
                  <span className="romaji-text" style={{ fontSize: 12 }}>{toRomaji(opt)}</span>
                )}
              </button>
            ))}
          </div>
          {gameFeedback && (
            <div className="row-between card-low">
              <strong style={{ color: gameFeedback === 'correct' ? 'var(--tertiary)' : 'var(--danger)' }}>
                {gameFeedback === 'correct' ? '✅ Correct!' : `Answer: ${quizData.answer}`}
              </strong>
              <button
                className="btn btn-primary"
                onClick={() => {
                  setGameRound((r) => r + 1);
                  setGameFeedback(null);
                }}
              >
                Next Round →
              </button>
            </div>
          )}
        </div>
      )}

      <div style={{ textAlign: 'right' }}>
        <button className="btn btn-tertiary" onClick={onComplete}>
          <CheckCircle2 size={15} /> Mark Verbs Practiced
        </button>
      </div>
    </div>
  );
};
