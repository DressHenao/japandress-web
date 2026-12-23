import React, { useEffect, useMemo, useState } from 'react';
import { CheckCircle2, Mic, Square, Volume2 } from 'lucide-react';
import { ReadingMode } from '../types/japanese';
import { toRomaji } from '../data/romajiConverter';
import {
  createJapaneseSpeechRecognizer,
  isPronunciationMatch,
  speakJapanese
} from '../services/speechService';

interface PronunciationCardProps {
  targetJapanese: string;
  targetRomaji: string;
  targetEnglish?: string;
  readingMode: ReadingMode;
  title?: string;
  onMatched?: () => void;
}

export const PronunciationCard: React.FC<PronunciationCardProps> = ({
  targetJapanese,
  targetRomaji,
  targetEnglish = '',
  readingMode,
  title = 'Listen & Speak',
  onMatched
}) => {
  const recognizer = useMemo(() => createJapaneseSpeechRecognizer(), []);
  const [isListening, setIsListening] = useState(false);
  const [partial, setPartial] = useState('');
  const [heard, setHeard] = useState<string | null>(null);
  const [matched, setMatched] = useState<boolean | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [peekRomaji, setPeekRomaji] = useState(false);

  useEffect(() => {
    setHeard(null);
    setMatched(null);
    setPartial('');
    setError(null);
    setPeekRomaji(false);
  }, [targetJapanese]);

  const handleToggleSpeak = () => {
    if (isListening) {
      recognizer.stop();
      setIsListening(false);
      return;
    }
    setError(null);
    setPartial('');
    setIsListening(true);
    recognizer.start(
      (candidates) => {
        const hit = candidates.find((c) =>
          isPronunciationMatch(c, targetJapanese, targetRomaji, targetEnglish)
        );
        const best = hit ?? candidates[0] ?? '';
        const isOk = Boolean(hit);
        setHeard(best);
        setMatched(isOk);
        if (isOk) onMatched?.();
      },
      (p) => setPartial(p),
      (errMsg) => setError(errMsg),
      () => setIsListening(false)
    );
  };

  return (
    <div
      className="card-low stack-sm"
      style={{
        borderColor: isListening
          ? 'var(--danger)'
          : matched === true
            ? 'var(--tertiary)'
            : 'var(--border)',
        background:
          matched === true
            ? 'color-mix(in srgb, var(--tertiary-container) 55%, var(--surface))'
            : 'var(--surface-low)'
      }}
    >
      <div className="row-between">
        <span style={{ fontWeight: 700, fontSize: 13 }}>{title}</span>
        {matched === true && (
          <span className="badge badge-tertiary">
            <CheckCircle2 size={14} /> Nice pronunciation!
          </span>
        )}
      </div>

      <div>
        <div className="jp" style={{ fontSize: 20, fontWeight: 700 }}>
          {targetJapanese}
        </div>
        {readingMode === 'beginner' || peekRomaji ? (
          <div className="romaji-text">{targetRomaji}</div>
        ) : (
          <span className="romaji-hidden" onClick={() => setPeekRomaji(true)}>
            Tap to peek romaji
          </span>
        )}
      </div>

      <div className="row">
        <button className="btn btn-outline" style={{ flex: 1 }} onClick={() => speakJapanese(targetJapanese)}>
          <Volume2 size={16} /> Listen
        </button>
        <button
          className={`btn ${isListening ? 'btn-danger' : 'btn-primary'}`}
          style={{ flex: 1 }}
          onClick={handleToggleSpeak}
        >
          {isListening ? <Square size={15} /> : <Mic size={16} />}
          {isListening ? 'Listening…' : 'Speak'}
        </button>
      </div>

      {isListening && partial && (
        <div style={{ fontSize: 13, color: 'var(--primary)' }}>Hearing: {partial}</div>
      )}

      {heard && (
        <div style={{ fontSize: 13 }}>
          <span style={{ color: 'var(--text-muted)' }}>Heard: </span>
          <strong className="jp">{heard}</strong>{' '}
          <span className="romaji-text">({toRomaji(heard)})</span>
          {matched === false && (
            <div style={{ color: 'var(--text-muted)', marginTop: 2 }}>
              Tap Listen and try speaking again!
            </div>
          )}
        </div>
      )}

      {error && <div style={{ fontSize: 12, color: 'var(--danger)' }}>{error}</div>}
    </div>
  );
};
