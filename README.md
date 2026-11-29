# Kisan Saathi Voice

A voice-first assistant that tells farmers which Central and Karnataka government schemes they qualify for, in **Kannada, Hindi, or English**.

## Run with Docker
```bash
docker compose up --build
```
Open `http://localhost:3000` in **Chrome** or **Microsoft Edge** and allow microphone access. No API keys or `.env` file are required.

## Run locally without Docker
```bash
npm install
npm run dev
```
Open the local URL printed by Vite (default `http://localhost:5173`).

## What it does
1. **Pick a language:** English, Kannada (`ಕನ್ನಡ`), or Hindi (`हिन्दी`).
2. **Answer 8 quick spoken questions** (with tap buttons and a **Tap to speak** retry control at every step):
   * District
   * Land size (acres, guntas, or hectares)
   * Land ownership (own or rented/leased)
   * Main crop
   * Water source (rainfed/dryland or borewell/canal)
   * Bank account
   * Karnataka FRUITS Farmer ID
   * Family income-tax / regular government job status
3. **Rules engine (`src/backend/engine.js` + `src/backend/data/schemes.json`):** Evaluates 8 schemes (**PM-KISAN**, **PM Fasal Bima Yojana**, **Kisan Credit Card**, **PM-KUSUM**, **Soil Health Card**, **SMAM**, **Raitha Siri**, and **Krishi Bhagya**) and returns **Eligible**, **Maybe, needs checking**, or **Not eligible** with a clear reason, required documents, official apply link, and a printable readiness card.

## Notes
* Speech uses the browser Web Speech API (`SpeechRecognition` and `speechSynthesis`) with Indian locale voice ranking (`en-IN`, `kn-IN`, `hi-IN`). For Kannada speech output on Windows desktop, Microsoft Edge or Android Chrome is recommended.
* Every question has full tap-button support so the flow works even when the microphone is blocked or in noisy environments.
* SMS reminders run in demo mode without `VITE_SMS_KEY` (see `.env.example`).
