const SR = window.SpeechRecognition || window.webkitSpeechRecognition
export const canListen = !!SR

function loadVoices() {
  return new Promise((res) => {
    if (!('speechSynthesis' in window)) return res([])
    const v = speechSynthesis.getVoices()
    if (v.length) return res(v)
    let done = false
    const finish = (list) => { if (!done) { done = true; res(list) } }
    const timer = setTimeout(() => finish(speechSynthesis.getVoices()), 500)
    speechSynthesis.addEventListener('voiceschanged', () => {
      clearTimeout(timer)
      finish(speechSynthesis.getVoices())
    }, { once: true })
  })
}

const INDIAN_HINT = /india|indian|neerja|prabhat|heera|ravi|rishi|veena|lekha|sapna|gagan|swara|madhur/i

function findVoice(voices, lang) {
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
  if ('speechSynthesis' in window) speechSynthesis.cancel()
}

export async function say(text, lang) {
  if (!('speechSynthesis' in window)) return
  const voices = await loadVoices()
  const voice = findVoice(voices, lang)
  if (speechSynthesis.speaking || speechSynthesis.pending) {
    speechSynthesis.cancel()
    await new Promise((r) => setTimeout(r, 60))
  }
  await new Promise((res) => {
    let done = false
    const finish = () => { if (!done) { done = true; clearTimeout(timer); res() } }
    const timer = setTimeout(finish, Math.max(4000, text.length * 140))
    const u = new SpeechSynthesisUtterance(text)
    if (voice) u.voice = voice
    u.lang = voice ? voice.lang : lang
    u.rate = 0.9
    u.onend = u.onerror = finish
    speechSynthesis.speak(u)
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
