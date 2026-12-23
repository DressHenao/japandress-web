import React, { useEffect, useState } from 'react';
import { ArrowLeft, Gamepad2, RotateCcw, Send, Sparkles, Volume2 } from 'lucide-react';
import { AiSettings, DialogueMessage, DialogueScenario, ReadingMode } from '../types/japanese';
import { DIALOGUE_SCENARIOS } from '../data/dialogueScenarios';
import { speakJapanese } from '../services/speechService';
import { continueDialogueWithAi } from '../services/tutorService';
import { capitalize, toRomaji } from '../data/romajiConverter';
import { KuroMascot } from '../components/KuroMascot';

interface DialogueViewProps {
  initialScenarioId?: string;
  readingMode: ReadingMode;
  aiSettings: AiSettings;
  onBack: () => void;
  onComplete: () => void;
  onOpenAiSettings: () => void;
}

const SURVIVAL_ROUNDS = [
  {
    place: '☕ Café',
    npcJp: 'いらっしゃいませ！ なに を のみます か？',
    npcRomaji: 'Irasshaimase! Nani o nomimasu ka?',
    npcEn: 'Welcome! What would you like to drink?',
    options: [
      { jp: 'コーヒー を ください。', en: 'Coffee, please.', ok: true },
      { jp: 'えき は どこ です か？', en: 'Where is the station?', ok: false },
      { jp: 'ねつ が あります。', en: 'I have a fever.', ok: false }
    ]
  },
  {
    place: '🚆 Train Station',
    npcJp: 'こんにちは！ どこ へ いきます か？',
    npcRomaji: 'Konnichiwa! Doko e ikimasu ka?',
    npcEn: 'Hello! Where are you heading?',
    options: [
      { jp: 'おやすみなさい。', en: 'Good night.', ok: false },
      { jp: 'しぶや へ いきます。', en: 'I am going to Shibuya.', ok: true },
      { jp: 'りんご を たべます。', en: 'I eat apples.', ok: false }
    ]
  },
  {
    place: '🏥 Hospital',
    npcJp: 'きょう は どう しました か？',
    npcRomaji: 'Kyou wa dou shimashita ka?',
    npcEn: 'What brings you in today?',
    options: [
      { jp: 'あたま が いたい です。', en: 'My head hurts.', ok: true },
      { jp: 'これ は いくら です か？', en: 'How much is this?', ok: false },
      { jp: 'いただきます！', en: "Let's eat!", ok: false }
    ]
  },
  {
    place: '🛍️ Clothing Shop',
    npcJp: 'なに を さがしています か？',
    npcRomaji: 'Nani o sagashite imasu ka?',
    npcEn: 'What are you looking for?',
    options: [
      { jp: 'しろい シャツ を さがしています。', en: 'I am looking for a white shirt.', ok: true },
      { jp: 'ろくじ に おきます。', en: 'I wake up at 6.', ok: false },
      { jp: 'ねこ が さんびき います。', en: 'There are 3 cats.', ok: false }
    ]
  }
];

function starterMsg(s: DialogueScenario): DialogueMessage {
  return {
    id: `init_${s.id}`,
    isUser: false,
    japanese: s.starterPromptHiragana,
    romaji: s.starterPromptRomaji,
    english: s.starterPromptEnglish,
    suggestedReplies: s.starterHints
  };
}

export const DialogueView: React.FC<DialogueViewProps> = ({
  initialScenarioId,
  readingMode,
  aiSettings,
  onBack,
  onComplete,
  onOpenAiSettings
}) => {
  const initial =
    DIALOGUE_SCENARIOS.find((s) => s.id === initialScenarioId) ?? DIALOGUE_SCENARIOS[0];
  const [tab, setTab] = useState<'chat' | 'game'>('chat');
  const [scenario, setScenario] = useState<DialogueScenario>(initial);
  const [messages, setMessages] = useState<DialogueMessage[]>([starterMsg(initial)]);
  const [input, setInput] = useState('');
  const [isSending, setIsSending] = useState(false);

  // Quick-Reply Survival Minigame state
  const [roundIdx, setRoundIdx] = useState(0);
  const [pickedOpt, setPickedOpt] = useState<number | null>(null);
  const [gameScore, setGameScore] = useState(0);

  const survivalRound = SURVIVAL_ROUNDS[roundIdx % SURVIVAL_ROUNDS.length];

  useEffect(() => {
    if (initialScenarioId) {
      const found = DIALOGUE_SCENARIOS.find((s) => s.id === initialScenarioId);
      if (found) {
        setScenario(found);
        setMessages([starterMsg(found)]);
      }
    }
  }, [initialScenarioId]);

  const selectScenario = (s: DialogueScenario) => {
    setScenario(s);
    setMessages([starterMsg(s)]);
    setInput('');
  };

  const handleSend = async (overrideText?: string) => {
    const text = (overrideText ?? input).trim();
    if (!text || isSending) return;

    const userMsg: DialogueMessage = { id: `u_${Date.now()}`, isUser: true, japanese: text };
    const nextHistory = [...messages, userMsg];
    setMessages(nextHistory);
    setInput('');
    setIsSending(true);

    try {
      const turn = await continueDialogueWithAi(aiSettings, scenario, nextHistory, text);
      const aiMsg: DialogueMessage = {
        id: `a_${Date.now()}`,
        isUser: false,
        japanese: turn.replyJapanese,
        romaji: turn.replyRomaji,
        english: turn.replyEnglish,
        tutorFeedback: turn.tutorFeedback,
        suggestedReplies: turn.suggestedReplies
      };
      setMessages((prev) => [...prev, aiMsg]);
      onComplete();
    } finally {
      setIsSending(false);
    }
  };

  const lastAiHints =
    [...messages].reverse().find((m) => !m.isUser)?.suggestedReplies ?? scenario.starterHints;

  return (
    <div className="stack">
      <div className="row-between">
        <div className="row">
          <button className="btn btn-outline" onClick={onBack}>
            <ArrowLeft size={16} /> Back
          </button>
          <KuroMascot pose="standing" size={58} />
          <div>
            <h2 style={{ margin: 0, fontSize: 20 }}>Real-Life Dialogues &amp; AI Tutor</h2>
            <div style={{ fontSize: 12, color: 'var(--text-muted)' }}>
              {scenario.settingDescription}
            </div>
          </div>
        </div>
        <div className="row">
          <div className="nav-tabs">
            <button className={`nav-tab ${tab === 'chat' ? 'active' : ''}`} onClick={() => setTab('chat')}>
              Roleplay Chat
            </button>
            <button className={`nav-tab ${tab === 'game' ? 'active' : ''}`} onClick={() => setTab('game')}>
              <Gamepad2 size={14} /> Quick-Reply Game
            </button>
          </div>
          <button className="btn btn-outline" onClick={onOpenAiSettings}>
            <Sparkles size={15} />{' '}
            {aiSettings.mode === 'offline'
              ? 'Offline Mode'
              : aiSettings.mode === 'webllm'
                ? 'WebGPU AI'
                : 'Gemini BYOK'}
          </button>
        </div>
      </div>

      {tab === 'game' ? (
        <div className="card stack" style={{ maxWidth: 600, margin: '0 auto', width: '100%' }}>
          <div className="row-between">
            <span className="badge badge-primary">Score: {gameScore}</span>
            <span className="badge badge-secondary">{survivalRound.place}</span>
          </div>
          <div className="card-low stack-sm" style={{ padding: 18 }}>
            <div className="row-between">
              <div className="jp" style={{ fontSize: 22, fontWeight: 800 }}>
                {survivalRound.npcJp}
              </div>
              <button className="btn btn-outline" onClick={() => speakJapanese(survivalRound.npcJp)}>
                <Volume2 size={15} /> Hear
              </button>
            </div>
            {readingMode === 'beginner' && (
              <div className="romaji-text">{survivalRound.npcRomaji}</div>
            )}
            <div style={{ fontSize: 14, color: 'var(--text-muted)' }}>{survivalRound.npcEn}</div>
          </div>

          <div className="stack-sm">
            {survivalRound.options.map((opt, idx) => (
              <button
                key={opt.jp}
                className={`btn jp ${
                  pickedOpt !== null
                    ? opt.ok
                      ? 'btn-tertiary'
                      : pickedOpt === idx
                        ? 'btn-danger'
                        : 'btn-outline'
                    : 'btn-outline'
                }`}
                style={{ padding: 14, justifyContent: 'space-between', alignItems: 'center' }}
                onClick={() => {
                  if (pickedOpt !== null) return;
                  setPickedOpt(idx);
                  if (opt.ok) {
                    setGameScore((s) => s + 1);
                    onComplete();
                    speakJapanese(opt.jp);
                  }
                }}
              >
                <div style={{ textAlign: 'left' }}>
                  <div className="jp" style={{ fontSize: 16, fontWeight: 700 }}>{opt.jp}</div>
                  {readingMode === 'beginner' && (
                    <div style={{ fontSize: 12, opacity: 0.85 }}>{capitalize(toRomaji(opt.jp))}</div>
                  )}
                </div>
                {pickedOpt !== null && <span style={{ fontSize: 12, opacity: 0.85 }}>{opt.en}</span>}
              </button>
            ))}
          </div>

          {pickedOpt !== null && (
            <div className="row-between card-low">
              <strong style={{ color: survivalRound.options[pickedOpt].ok ? 'var(--tertiary)' : 'var(--danger)' }}>
                {survivalRound.options[pickedOpt].ok
                  ? '✅ Natural response!'
                  : 'Try another reply next time!'}
              </strong>
              <button
                className="btn btn-primary"
                onClick={() => {
                  setRoundIdx((r) => r + 1);
                  setPickedOpt(null);
                }}
              >
                Next Scenario →
              </button>
            </div>
          )}
        </div>
      ) : (
        <>
          <div className="row-between">
            <div className="row">
              {DIALOGUE_SCENARIOS.map((s) => (
                <button
                  key={s.id}
                  className={`chip ${s.id === scenario.id ? 'active' : ''}`}
                  onClick={() => selectScenario(s)}
                >
                  {s.emoji} {s.title}
                </button>
              ))}
            </div>
            <button className="btn btn-ghost" onClick={() => selectScenario(scenario)}>
              <RotateCcw size={15} /> Restart
            </button>
          </div>

          <div className="card stack" style={{ minHeight: 360 }}>
            <div className="stack-sm" style={{ maxHeight: 420, overflowY: 'auto', paddingRight: 4 }}>
              {messages.map((m) => (
                <div
                  key={m.id}
                  style={{
                    alignSelf: m.isUser ? 'flex-end' : 'flex-start',
                    maxWidth: '85%',
                    background: m.isUser ? 'var(--primary)' : 'var(--surface-low)',
                    color: m.isUser ? '#fff' : 'var(--text)',
                    borderRadius: 16,
                    padding: '12px 14px',
                    border: m.isUser ? 'none' : '1px solid var(--border)'
                  }}
                >
                  <div className="row-between" style={{ gap: 8 }}>
                    <div className="jp" style={{ fontSize: 17, fontWeight: 700 }}>
                      {m.japanese}
                    </div>
                    {!m.isUser && (
                      <button
                        className="btn btn-ghost"
                        style={{ padding: 4 }}
                        onClick={() => speakJapanese(m.japanese)}
                      >
                        <Volume2 size={15} />
                      </button>
                    )}
                  </div>
                  {!m.isUser && readingMode === 'beginner' && m.romaji && (
                    <div className="romaji-text" style={{ fontSize: 12 }}>
                      {m.romaji}
                    </div>
                  )}
                  {!m.isUser && m.english && (
                    <div style={{ fontSize: 13, marginTop: 2 }}>{m.english}</div>
                  )}
                  {!m.isUser && m.tutorFeedback && (
                    <div
                      style={{
                        marginTop: 6,
                        paddingTop: 6,
                        borderTop: '1px solid var(--border)',
                        fontSize: 12,
                        color: 'var(--text-muted)'
                      }}
                    >
                      💡 {m.tutorFeedback}
                    </div>
                  )}
                </div>
              ))}
              {isSending && (
                <div style={{ fontSize: 13, color: 'var(--text-muted)' }}>Tutor is thinking…</div>
              )}
            </div>

            <div className="row">
              {lastAiHints.map((h, i) => (
                <button
                  key={`${h.hiragana}_${i}`}
                  className="chip"
                  onClick={() => handleSend(h.hiragana)}
                >
                  <span className="jp">{h.hiragana}</span>
                  <span style={{ color: 'var(--text-muted)' }}>({h.english})</span>
                </button>
              ))}
            </div>

            <div className="row">
              <input
                className="input"
                style={{ flex: 1 }}
                placeholder="Reply in Japanese, Romaji, or ask a question in English…"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleSend()}
              />
              <button
                className="btn btn-primary"
                disabled={isSending || !input.trim()}
                onClick={() => handleSend()}
              >
                <Send size={15} /> Send
              </button>
            </div>
          </div>
        </>
      )}
    </div>
  );
};
