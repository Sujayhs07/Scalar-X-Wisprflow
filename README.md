# Kisan Dhwani (किसान ध्वनि · ಕಿಸಾನ್ ಧ್ವನಿ)

<div align="center">
  <img src="public/logo.svg" width="96" height="96" alt="Kisan Dhwani Logo" />
  <p><strong>Voice-First Government Scheme Eligibility Assistant for Indian Farmers</strong></p>
  <p><em>Built for Scaler x Wispr Flow Hackathon</em></p>
</div>

---

A voice-first assistant that tells farmers across India which **Central and State government welfare schemes** they qualify for, in **Kannada (`ಕನ್ನಡ`), Hindi (`हिन्दी`), or English**.

## Docker Deployment & Specifications

Kisan Dhwani includes a hardened, multi-stage Docker setup engineered to run reliably on **any laptop or computer** (Windows, macOS Intel & Apple Silicon M1/M2/M3/M4, and Linux) with zero API keys or external dependencies.

### 1. Run with Docker Compose (Recommended)
```bash
docker compose up --build
```
Open **`http://localhost:3000`** in **Chrome** or **Microsoft Edge** and allow microphone access.

*If port 3000 is occupied on your machine, pass a custom port without modifying code:*
```bash
PORT=3001 docker compose up --build
```

### 2. Run with Standalone Docker CLI
```bash
# Build universal multi-stage image
docker build -t kisan-dhwani .

# Run container on port 3000
docker run -d -p 3000:3000 --name kisan-dhwani --restart unless-stopped kisan-dhwani
```

### Docker Architecture Specifications

| Specification | Implementation | Purpose & Benefit |
| :--- | :--- | :--- |
| **Builder Stage** | `node:20-alpine` | Lightweight (~180MB) Alpine Linux environment that builds the optimized production Vite bundle. |
| **Runtime Stage** | `nginx:alpine` | Minimal footprint production web server (~25MB) serving static assets with high concurrency. |
| **CPU Architecture** | Multi-Arch (`linux/amd64`, `linux/arm64`) | Runs natively on Intel/AMD PCs, Windows WSL2/Hyper-V, and Apple Silicon (M1/M2/M3/M4 Macs) without emulation. |
| **Port Exposure** | `EXPOSE 3000` (`${PORT:-3000}:3000`) | Standard unprivileged port mapping with dynamic host port override. |
| **Health Check** | `HEALTHCHECK wget http://localhost:3000/` | Periodic 30-second automated ping ensuring the container is healthy and serving pages. |
| **Network Optimization** | Nginx Gzip Compression | Automatically compresses CSS, JavaScript, JSON, and SVG for fast rural mobile loading. |
| **Cache Strategy** | Immutable Asset Caching | 1-year immutable caching on hashed bundles (`/assets/`) and zero-cache on `index.html` for instant updates. |
| **Build Isolation** | `.dockerignore` | Prevents local `node_modules`, `dist`, `.git`, `.env`, macOS `.DS_Store`, and Windows artifacts from polluting the container image. |
| **Zero Setup** | Out of the box | No `.env` file, database setup, or external API keys required to test the entire application. |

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
