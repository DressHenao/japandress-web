import React from 'react';
import { ArrowRight, Search } from 'lucide-react';
import { ModuleId } from '../types/japanese';
import { KuroMascot } from '../components/KuroMascot';

interface ToolkitViewProps {
  onOpenModule: (mod: ModuleId) => void;
  onOpenSearch: () => void;
}

const TOOLS: Array<{ id: ModuleId; emoji: string; title: string; badge: string; desc: string }> = [
  { id: 'checker', emoji: '✅', title: 'Sentence Checker & Particles', badge: 'ぶんしょうチェック', desc: 'Check any Romaji or Japanese sentence or fill "_" blanks for particle advice.' },
  { id: 'dialogue', emoji: '💬', title: 'Dialogue & Free AI Tutor', badge: 'かいわれんしゅう', desc: 'Roleplay 6 real-life scenarios or ask open Japanese grammar questions.' },
  { id: 'questions', emoji: '❓', title: 'Asking Questions Master', badge: 'しつもん', desc: 'Interactive Yes/No (Do/Did), Polite Modals, and WH Slot-Replacer.' },
  { id: 'numbers', emoji: '🔢', title: 'Numbers & Counters (0–9,999)', badge: 'すうじ・かぞえかた', desc: 'Live number builder, 6 counter charts, and endless counting quiz.' },
  { id: 'kana', emoji: 'あ', title: 'Kana & Writing Pad', badge: 'ひらがな & カタカナ', desc: '46 Hiragana, 46 Katakana, Dakuten/Combos, stroke tracing & quiz.' },
  { id: 'scratch', emoji: '🪜', title: 'Learn From Scratch Ladders', badge: 'はじめから', desc: 'Step-by-step sentence ladders from single words to full questions.' },
  { id: 'verbs', emoji: '⚡', title: '5 Verbs a Day by Space', badge: 'まいにち どうし', desc: 'Conjugations, fixed te-forms, formulas & WH-questions by place.' },
  { id: 'particles', emoji: '🧩', title: 'Particles & Prepositions', badge: 'じょし', desc: '12 core particles, 6 spatial positions, and fill-in puzzle game.' },
  { id: 'vocabulary', emoji: '📦', title: 'Vocabulary & Box Game', badge: 'たんご', desc: '48 everyday words with audio + Move Boxes sentence builder.' }
];

export const ToolkitView: React.FC<ToolkitViewProps> = ({ onOpenModule, onOpenSearch }) => {
  return (
    <div className="stack">
      <div className="card-low row-between" style={{ borderColor: 'var(--primary)' }}>
        <div className="row">
          <KuroMascot pose="walking" size={58} />
          <div>
            <div style={{ fontWeight: 800, fontSize: 18 }}>🔍 Look Up &amp; Test Any Word</div>
            <div style={{ fontSize: 13, color: 'var(--text-muted)' }}>
              Search 200+ built-in words (or define any word with AI), then immediately speak, write,
              test it in a sentence, or save it to Daily Review.
            </div>
          </div>
        </div>
        <button className="btn btn-primary" onClick={onOpenSearch}>
          <Search size={15} /> Open Word Lab (Ctrl+K)
        </button>
      </div>

      <div className="grid-3">
        {TOOLS.map((t) => (
          <div
            key={t.id}
            className="card card-clickable stack-sm"
            onClick={() => onOpenModule(t.id)}
          >
            <div className="row-between">
              <span style={{ fontSize: 24 }}>{t.emoji}</span>
              <span className="badge badge-muted jp">{t.badge}</span>
            </div>
            <div style={{ fontWeight: 800, fontSize: 16 }}>{t.title}</div>
            <div style={{ fontSize: 13, color: 'var(--text-muted)', flex: 1 }}>{t.desc}</div>
            <div style={{ fontSize: 12, fontWeight: 700, color: 'var(--primary)' }}>
              Open <ArrowRight size={13} style={{ verticalAlign: 'middle' }} />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
