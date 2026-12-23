import React, { useState } from 'react';
import { Cpu, KeyRound, ShieldCheck, WifiOff, X } from 'lucide-react';
import { AiSettings } from '../types/japanese';
import {
  GEMINI_MODELS,
  initWebLlmEngine,
  isWebGpuAvailable,
  testGeminiApiKey,
  WEBLLM_MODELS,
  WebLlmStatus
} from '../services/tutorService';

interface AiSettingsModalProps {
  isOpen: boolean;
  onClose: () => void;
  settings: AiSettings;
  onUpdateSettings: (next: AiSettings) => void;
  webLlmStatus: WebLlmStatus;
  onWebLlmStatus: (status: WebLlmStatus) => void;
}

export const AiSettingsModal: React.FC<AiSettingsModalProps> = ({
  isOpen,
  onClose,
  settings,
  onUpdateSettings,
  webLlmStatus,
  onWebLlmStatus
}) => {
  const [apiKeyDraft, setApiKeyDraft] = useState(settings.geminiApiKey);
  const [geminiModelDraft, setGeminiModelDraft] = useState(
    settings.geminiModel === 'gemini-2.5-flash' ? 'gemini-4-hydrogen' : settings.geminiModel
  );
  const [isTestingKey, setIsTestingKey] = useState(false);
  const [keyTestResult, setKeyTestResult] = useState<{ ok: boolean; message: string } | null>(null);
  const hasWebGpu = isWebGpuAvailable();

  if (!isOpen) return null;

  const handleTestAndSaveKey = async () => {
    const clean = apiKeyDraft.trim();
    if (!clean || isTestingKey) return;
    setIsTestingKey(true);
    setKeyTestResult(null);
    onUpdateSettings({
      ...settings,
      mode: 'gemini_byok',
      geminiApiKey: clean,
      geminiModel: geminiModelDraft
    });
    const res = await testGeminiApiKey(clean, geminiModelDraft);
    setKeyTestResult(res);
    setIsTestingKey(false);
  };

  const handleLoadWebLlm = async (modelId: string) => {
    const next: AiSettings = { ...settings, mode: 'webllm', webLlmModelId: modelId };
    onUpdateSettings(next);
    try {
      await initWebLlmEngine(modelId, onWebLlmStatus);
    } catch {
      // status already updated
    }
  };

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal-panel stack" onClick={(e) => e.stopPropagation()}>
        <div className="row-between">
          <div>
            <div style={{ fontWeight: 800, fontSize: 18 }}>Free AI Tutor Settings</div>
            <div style={{ fontSize: 12, color: 'var(--text-muted)' }}>
              100% static & free on GitHub Pages — choose how AI features run in your browser.
            </div>
          </div>
          <button className="btn btn-ghost" onClick={onClose}>
            <X size={20} />
          </button>
        </div>

        {/* Option 1: Offline Instant */}
        <div
          className="card-low stack-sm card-clickable"
          style={{
            borderColor: settings.mode === 'offline' ? 'var(--primary)' : 'var(--border)'
          }}
          onClick={() => onUpdateSettings({ ...settings, mode: 'offline' })}
        >
          <div className="row-between">
            <div className="row">
              <WifiOff size={18} />
              <strong>Instant Offline Mode (Default · 0 MB)</strong>
            </div>
            {settings.mode === 'offline' && <span className="badge badge-primary">Active</span>}
          </div>
          <div style={{ fontSize: 13, color: 'var(--text-muted)' }}>
            All 9+ modules, Kana, Asking Questions, audio, writing pad, dictionary, and rule-based
            particle checker work instantly on every phone and laptop with zero downloads.
          </div>
        </div>

        {/* Option 2: Free Local WebGPU AI (WebLLM) */}
        <div
          className="card-low stack-sm"
          style={{
            borderColor: settings.mode === 'webllm' ? 'var(--primary)' : 'var(--border)'
          }}
        >
          <div className="row-between">
            <div className="row">
              <Cpu size={18} />
              <strong>Free In-Browser WebGPU AI (WebLLM)</strong>
            </div>
            {settings.mode === 'webllm' && (
              <span className="badge badge-tertiary">
                {webLlmStatus.state === 'ready' ? 'Ready' : 'Selected'}
              </span>
            )}
          </div>
          <div style={{ fontSize: 13, color: 'var(--text-muted)' }}>
            Downloads directly from Hugging Face into your browser cache (never hosted on GitHub).
            Runs locally on your GPU with strict JSON output for accurate Japanese tutoring.
          </div>

          {!hasWebGpu && (
            <div style={{ fontSize: 12, color: 'var(--danger)' }}>
              WebGPU was not detected in this browser. Use desktop Chrome/Edge or try Gemini BYOK below.
            </div>
          )}

          <div className="stack-sm">
            {WEBLLM_MODELS.map((m) => (
              <div
                key={m.id}
                className="card row-between"
                style={{ padding: '10px 12px' }}
              >
                <div>
                  <div style={{ fontWeight: 700, fontSize: 13 }}>
                    {m.label} <span className="badge badge-muted">{m.sizeLabel}</span>
                  </div>
                  <div style={{ fontSize: 12, color: 'var(--text-muted)' }}>{m.vramNote}</div>
                </div>
                <button
                  className="btn btn-primary"
                  disabled={!hasWebGpu || webLlmStatus.state === 'loading'}
                  onClick={() => handleLoadWebLlm(m.id)}
                >
                  {webLlmStatus.loadedModelId === m.id && webLlmStatus.state === 'ready'
                    ? 'Loaded'
                    : 'Download & Enable'}
                </button>
              </div>
            ))}
          </div>

          {webLlmStatus.state !== 'idle' && (
            <div className="stack-sm" style={{ marginTop: 6 }}>
              <div className="progress-bar">
                <div
                  className="progress-fill"
                  style={{ width: `${Math.round(webLlmStatus.progress * 100)}%` }}
                />
              </div>
              <div style={{ fontSize: 12, color: webLlmStatus.state === 'error' ? 'var(--danger)' : 'var(--text-muted)' }}>
                {webLlmStatus.text}
              </div>
            </div>
          )}
        </div>

        {/* Option 3: Bring Your Own Free Gemini Key */}
        <div
          className="card-low stack-sm"
          style={{
            borderColor: settings.mode === 'gemini_byok' ? 'var(--primary)' : 'var(--border)'
          }}
        >
          <div className="row-between">
            <div className="row">
              <KeyRound size={18} />
              <strong>Bring Your Own Gemini API Key (Best for Mobile)</strong>
            </div>
            {settings.mode === 'gemini_byok' && <span className="badge badge-primary">Active</span>}
          </div>
          <div style={{ fontSize: 13, color: 'var(--text-muted)' }}>
            Paste your own free API key from{' '}
            <a href="https://aistudio.google.com/" target="_blank" rel="noreferrer" style={{ color: 'var(--primary)' }}>
              Google AI Studio
            </a>
            . Stored strictly in your browser&apos;s localStorage and sent directly to Google.
          </div>
          <div className="stack-sm">
            <select
              className="input"
              value={geminiModelDraft}
              onChange={(e) => {
                setGeminiModelDraft(e.target.value);
                setKeyTestResult(null);
              }}
            >
              {GEMINI_MODELS.map((m) => (
                <option key={m.id} value={m.id}>
                  {m.label}
                </option>
              ))}
            </select>
            <div className="row">
              <input
                className="input"
                type="password"
                style={{ flex: 1 }}
                placeholder="Paste your Gemini API key (AIza…)"
                value={apiKeyDraft}
                onChange={(e) => {
                  setApiKeyDraft(e.target.value);
                  setKeyTestResult(null);
                }}
              />
              <button
                className="btn btn-primary"
                disabled={!apiKeyDraft.trim() || isTestingKey}
                onClick={handleTestAndSaveKey}
              >
                <ShieldCheck size={15} /> {isTestingKey ? 'Testing…' : 'Test & Save'}
              </button>
            </div>
            {keyTestResult && (
              <div
                style={{
                  fontSize: 12,
                  fontWeight: 600,
                  color: keyTestResult.ok ? 'var(--tertiary)' : 'var(--danger)'
                }}
              >
                {keyTestResult.ok ? `✅ ${keyTestResult.message}` : `❌ ${keyTestResult.message}`}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
