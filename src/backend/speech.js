const SR = typeof window !== 'undefined' ? (window.SpeechRecognition || window.webkitSpeechRecognition) : null
export const canListen = !!SR

let voiceCache = []
let loadPromise = null

export function preloadVoices() {
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) return Promise.resolve([])
  voiceCache = speechSynthesis.getVoices()
  if (voiceCache.length) return Promise.resolve(voiceCache)
  if (!loadPromise) {
    loadPromise = new Promise((res) => {
      let done = false
      const finish = () => {
        if (!done) {
          done = true
          voiceCache = speechSynthesis.getVoices()
          res(voiceCache)
        }
      }
      speechSynthesis.addEventListener('voiceschanged', finish, { once: true })
      setTimeout(finish, 120)
    })
  }
  return loadPromise
}

// Preload voices immediately on module evaluation
if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
  preloadVoices()
  speechSynthesis.addEventListener('voiceschanged', () => {
    voiceCache = speechSynthesis.getVoices()
  })
}

function loadVoices() {
  if (voiceCache.length) return Promise.resolve(voiceCache)
  return preloadVoices()
}

const INDIAN_HINT = /india|indian|neerja|prabhat|heera|ravi|rishi|veena|lekha|sapna|gagan|swara|madhur|kannada|hindi/i

function findVoice(voices, lang) {
  if (!voices || !voices.length) return null
  const norm = (s) => (s || '').replace(/_/g, '-').toLowerCase()
  const target = norm(lang)
  const prefix = target.split('-')[0]
  const matches = voices.filter((v) => {
    const l = norm(v.lang)
    return l === target || l.startsWith(prefix + '-') || l === prefix
  })
  if (!matches.length) return null
  const score = (v) => {
    const l = norm(v.lang)
    let s = 0
    if (l === target) s += 100
    else if (l.endsWith('-in')) s += 80
    if (INDIAN_HINT.test(v.name)) s += 40
    if (/natural|online|google/i.test(v.name)) s += 10
    return s
  }
  return matches.sort((a, b) => score(b) - score(a))[0]
}

export async function hasVoiceFor(lang) {
  const voices = await loadVoices()
  return !!findVoice(voices, lang)
}

export function stopSpeaking() {
  if (typeof window !== 'undefined' && 'speechSynthesis' in window) speechSynthesis.cancel()
}

export async function say(text, lang) {
  if (typeof window === 'undefined' || !('speechSynthesis' in window) || !text) return
  const voices = await loadVoices()
  const voice = findVoice(voices, lang)

  // If the browser has no voice installed for Kannada (common on Windows default Chrome),
  // don't freeze the UI waiting for an unsupported speech utterance to timeout
  if (!voice && lang.startsWith('kn')) {
    const hasAnyKannada = voices.some((v) => (v.lang || '').toLowerCase().startsWith('kn'))
    if (!hasAnyKannada) return
  }

  if (speechSynthesis.speaking || speechSynthesis.pending) {
    speechSynthesis.cancel()
    await new Promise((r) => setTimeout(r, 40))
  }

  await new Promise((res) => {
    let done = false
    const finish = () => { if (!done) { done = true; clearTimeout(timer); res() } }
    // Fallback timer: max 9 seconds, safe against browser speech synthesis hangs
    const timer = setTimeout(finish, Math.min(9000, Math.max(2500, text.length * 80)))
    const u = new SpeechSynthesisUtterance(text)
    if (voice) u.voice = voice
    u.lang = voice ? voice.lang : lang
    u.rate = 0.95
    u.onend = finish
    u.onerror = finish
    try {
      speechSynthesis.speak(u)
    } catch {
      finish()
    }
  })
}

// Resolves { text, conf }. Rejects on silence, timeout or recognition error.
export function listen(lang, ms = 8000) {
  return new Promise((res, rej) => {
    if (!SR) return rej(new Error('unsupported'))
    const r = new SR()
    r.lang = lang
    r.interimResults = false
    r.maxAlternatives = 1
    let done = false
    const finish = (fn) => { if (!done) { done = true; clearTimeout(timer); fn() } }
    const timer = setTimeout(() => { r.stop(); finish(() => rej(new Error('timeout'))) }, ms)
    r.onresult = (e) => { const a = e.results[0][0]; finish(() => res({ text: a.transcript, conf: a.confidence })) }
    r.onerror = (e) => finish(() => rej(new Error(e.error)))
    r.onend = () => finish(() => rej(new Error('no speech')))
    try {
      r.start()
    } catch (e) {
      finish(() => rej(e))
    }
  })
}
