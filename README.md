# JapanDress · 日本語 (Web Edition)

A 100% free, static React + TypeScript Japanese learning web app ported and upgraded from the `JapanDress` Android Studio project — designed to host directly on **GitHub Pages** with zero server costs.

## Features
- **3-Tab Learning Structure:** Guided 5-Stage Path · Daily Review (Spaced Repetition in `localStorage`) · Toolkit.
- **Global Search & Test Any Word (`Ctrl+K`):** Look up any English, Romaji, Kana, or Kanji word from any screen, then immediately test pronunciation, trace Kana on the writing pad, test it in a sentence, or add it to Daily Review.
- **Asking Questions Unit (`しつもん`):** Bridges English's 3 question mechanisms (*Do/Did*, *Modals: Can/May I/Want/Shall/Must/Should*, *WH-Questions*) to Japanese's unified `+ か` rule.
- **Complete Kana + Modified Sounds:** 46 Hiragana, 46 Katakana, plus Dakuten (`が/ざ/だ/ば`), Handakuten (`ぱ`), Combos (`きゃ/しゃ/ちょ`), small `っ`, and long vowels `ー`.
- **Global Romaji / Kana-Only Toggle** + **Light / Dark Japanese Washi Theme**.
- **3-Layer Free AI:** Instant offline mode by default + optional **WebLLM (Qwen3-4B / Qwen2.5-3B)** running in-browser via WebGPU (downloaded directly from Hugging Face, never hosted on GitHub) + optional **Bring Your Own Gemini API Key**.

## Run Locally
```bash
npm install
npm run dev
```

## Deploy Free on GitHub Pages
1. Push this folder to a public GitHub repository on the `main` branch.
2. In your GitHub repo, open **Settings → Pages → Build and deployment → Source** and select **GitHub Actions**.
3. The included `.github/workflows/deploy.yml` automatically builds and publishes the static site!
