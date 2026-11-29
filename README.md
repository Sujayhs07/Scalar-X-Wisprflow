# Kisan Dhwani (किसान ध्वनि · ಕಿಸಾನ್ ಧ್ವನಿ)

<div align="center">
  <img src="public/logo.svg" width="96" height="96" alt="Kisan Dhwani Logo" />
  <p><strong>Voice-First Government Scheme Eligibility Assistant for Indian Farmers</strong></p>
  <p><em>Built for Scaler x Wispr Flow Hackathon</em></p>
</div>

---

A voice-first assistant that tells farmers across India which **Central and State government welfare schemes** they qualify for, in **Kannada (`ಕನ್ನಡ`), Hindi (`हिन्दी`), or English**.

## Quick Start with Docker
```bash
docker compose up --build
```
Open `http://localhost:3000` in **Chrome** or **Microsoft Edge** and allow microphone access. Zero API keys or configuration required out of the box.

## Run Locally without Docker
```bash
npm install
npm run dev
```
Open the local URL printed by Vite (default `http://localhost:5173`).

---

## What It Does

1. **Pick your language:** English, Kannada (`ಕನ್ನಡ`), or Hindi (`हिन्दी`) with active voice indication.
2. **Answer 9 spoken questions** (with tap buttons and a **Tap to speak** retry control at every step):
   * **State:** Karnataka, Maharashtra, Madhya Pradesh, Uttar Pradesh, Andhra Pradesh / Telangana, Odisha, Tamil Nadu, or Other State.
   * **District / Town:** Dynamically filtered to show only districts for the farmer's chosen state.
   * **Land size:** Simple entry in acres, guntas, bigha, or hectares.
   * **Land ownership:** Own land or rented/leased.
   * **Main crop:** Paddy/Rice, Wheat, Ragi/Millets, Maize, Sugarcane, Cotton, Pulses, or Vegetables/Fruits.
   * **Water source:** Rainfed/Dryland or Borewell/Canal/Irrigated.
   * **Bank account:** Active bank account for Direct Benefit Transfer (DBT).
   * **State Farmer Portal ID:** FRUITS (Karnataka), SAARA (MP), MahaDBT (Maharashtra), Krushak (Odisha), etc.
   * **Tax status:** Family income-tax or regular government job exclusion check.
3. **Rules Engine (`src/backend/engine.js` + `src/backend/data/schemes.json`):**
   * Evaluates national Central schemes (**PM-KISAN**, **PMFBY**, **KCC**, **PM-KUSUM**, **Soil Health Card**, **SMAM**) alongside state-specific welfare schemes (**Raitha Siri**, **Krishi Bhagya**, **Mukhyamantri Kisan Kalyan**, **MahaDBT Shetkari**, **Rythu Bharosa**, **CM-KISAN Odisha**, **UP Krishi Anudan**, etc.).
   * Returns **Eligible**, **Maybe, needs checking**, or **Not eligible** with clear farmer-friendly explanations.
4. **Actionable CSC & Bank Preparation:**
   * **Original vs. Xerox distinction:** Explicitly tells farmers which original documents to bring (e.g. original Aadhaar for fingerprint authentication, mobile handset for live OTP) and how many Xerox copies to submit.
   * **Nearest Center with Google Maps:** One-click links searching for nearest Raitha Samparka Kendras (RSK), Taluk Agriculture Offices, CSC Digital Seva, or bank branches near the farmer's district.
   * **Printable Readiness Card:** One-click print / PDF export to bring directly to the CSC center.

---

## Technical Highlights
* **Zero External API Cost:** Runs entirely client-side using the native Web Speech API (`SpeechRecognition` & `speechSynthesis`) with Indian locale voice ranking (`en-IN`, `kn-IN`, `hi-IN`).
* **Instant Voice Preloading:** Voices are preloaded at startup with memory caching for zero-latency speech transitions.
* **Resilient Offline / Low-Connectivity Fallback:** Complete tap-button interface and Microsoft Windows Indic font stack (`'Nirmala UI'`, `'Segoe UI'`) prevents font blocking and allows full operation in noisy rural environments or without microphone permissions.
* **Responsive Touch-First UI:** 48px touch targets, daylight-contrast design, and high readability on mobile screens.
