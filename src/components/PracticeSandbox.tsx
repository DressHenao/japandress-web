import React, { useEffect, useState } from 'react';
import { CheckCircle2, PenLine, Send, Volume2 } from 'lucide-react';
import { AiSettings, ReadingMode, SentenceCheckResult } from '../types/japanese';
import { romajiToHiragana } from '../data/romajiConverter';
import { speakJapanese } from '../services/speechService';
import { checkSentenceWithAi } from '../services/tutorService';

interface PracticeSandboxProps {
  title: string;
  prompt: string;
  placeholder: string;
  /** Optional target tokens (Japanese or romaji) — at least one should appear in the user's answer */
  expectedTokens?: string[];
  targetLabel?: string;
  exampleStarter?: string;
  readingMode: ReadingMode;
  aiSettings: AiSettings;
  onSuccess?: () => void;
}

export const PracticeSandbox: React.FC<PracticeSandboxProps> = ({
  title,
  prompt,
  placeholder,
  expectedTokens = [],
  targetLabel,
  exampleStarter,
  readingMode,
  aiSettings,
  onSuccess
}) => {
  const [input, setInput] = useState('');
  const [isChecking, setIsChecking] = useState(false);
  const [result, setResult] = useState<SentenceCheckResult | null>(null);
  const [missingTargetWarning, setMissingTargetWarning] = useState<string | null>(null);

  useEffect(() => {
    setInput('');
    setResult(null);
    setMissingTargetWarning(null);
  }, [title, targetLabel]);

  const handleCheck = async () => {
    const trimmed = input.trim();
    if (!trimmed || isChecking) return;

    // Verify user actually practiced the selected target word/pattern
    if (expectedTokens.length > 0) {
      const lower = trimmed.toLowerCase();
      const asHira = romajiToHiragana(trimmed);
      const matchedTarget = expectedTokens.some((tok) => {
        const t = tok.toLowerCase().trim();
        return t && (lower.includes(t) || trimmed.includes(tok) || asHira.includes(tok));
      });
      if (!matchedTarget) {
        setMissingTargetWarning(
          `Try including ${targetLabel || expectedTokens[0]} in your sentence!`
        );
      } else {
        setMissingTargetWarning(null);
      }
    } else {
      setMissingTargetWarning(null);
    }

    setIsChecking(true);
    try {
      const res = await checkSentenceWithAi(aiSettings, trimmed, 'CHECK_SENTENCE');
      setResult(res);
      if (res.isCorrect) onSuccess?.();
    } finally {
      setIsChecking(false);
    }
  };

  return (
    <div className="card-low stack-sm" style={{ borderColor: 'var(--primary)' }}>
      <div className="row-between">
        <div className="row" style={{ gap: 6 }}>
          <PenLine size={15} color="var(--primary)" />
          <strong style={{ fontSize: 14 }}>{title}</strong>
        </div>
        {exampleStarter && (
          <button
            className="chip"
            onClick={() => {
              setInput(exampleStarter);
              setResult(null);
              setMissingTargetWarning(null);
            }}
          >
            Try example
          </button>
        )}
      </div>

      <div style={{ fontSize: 13, color: 'var(--text-muted)' }}>{prompt}</div>

      <div className="row">
        <input
          className="input"
          style={{ flex: 1 }}
          placeholder={placeholder}
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && handleCheck()}
        />
        <button
          className="btn btn-primary"
          disabled={isChecking || !input.trim()}
          onClick={handleCheck}
        >
          <Send size={14} /> {isChecking ? 'Checking…' : 'Check'}
        </button>
      </div>

      {missingTargetWarning && (
        <div style={{ fontSize: 12, color: 'var(--secondary)', fontWeight: 600 }}>
          💡 {missingTargetWarning}
        </div>
      )}

      {result && (
        <div
          className="card stack-sm"
          style={{
            padding: 12,
            borderColor: result.isCorrect ? 'var(--tertiary)' : 'var(--secondary)'
          }}
        >
          <div className="row-between">
            <div className="row" style={{ gap: 6 }}>
              <span className={`badge ${result.isCorrect ? 'badge-tertiary' : 'badge-secondary'}`}>
                <CheckCircle2 size={12} />
                {result.isCorrect ? 'Correct / Natural!' : 'Suggested Fix'}
              </span>
              <span className="badge badge-muted">
                {result.source === 'offline' ? 'Offline Rules' : result.source.toUpperCase()}
              </span>
            </div>
            <button
              className="btn btn-ghost"
              style={{ padding: 4 }}
              onClick={() => speakJapanese(result.correctedJapanese)}
            >
              <Volume2 size={15} /> Hear
            </button>
          </div>
          <div className="jp" style={{ fontSize: 17, fontWeight: 800 }}>
            {result.correctedJapanese}
          </div>
          {readingMode === 'beginner' && (
            <div className="romaji-text" style={{ fontSize: 12 }}>{result.correctedRomaji}</div>
          )}
          {result.englishMeaning && <div style={{ fontSize: 13 }}>{result.englishMeaning}</div>}
          <div style={{ fontSize: 12, color: 'var(--text-muted)' }}>💡 {result.shortWhy}</div>
        </div>
      )}
    </div>
  );
};
