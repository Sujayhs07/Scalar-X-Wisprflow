import SCHEMES from './data/schemes.json'
import { T } from '../frontend/i18n.js'

export { SCHEMES }
export const Q = ['district', 'land', 'role', 'crop', 'water', 'bank', 'fruits', 'tax']

// [id, English, Kannada, Hindi, ...extra spoken aliases]
export const OPTS = {
  district: [
    ['belagavi', 'Belagavi', 'ಬೆಳಗಾವಿ', 'बेलगावी', 'belgaum'],
    ['dharwad', 'Dharwad', 'ಧಾರವಾಡ', 'धारवाड़', 'धारवाड'],
    ['mysuru', 'Mysuru', 'ಮೈಸೂರು', 'मैसूर', 'mysore'],
    ['mandya', 'Mandya', 'ಮಂಡ್ಯ', 'मांड्या'],
    ['tumakuru', 'Tumakuru', 'ತುಮಕೂರು', 'तुमकुरु', 'tumkur'],
    ['raichur', 'Raichur', 'ರಾಯಚೂರು', 'रायचूर'],
    ['kalaburagi', 'Kalaburagi', 'ಕಲಬುರಗಿ', 'कलबुर्गी', 'gulbarga'],
    ['ballari', 'Ballari', 'ಬಳ್ಳಾರಿ', 'बल्लारी', 'bellary'],
    ['bengaluru', 'Bengaluru', 'ಬೆಂಗಳೂರು', 'बेंगलुरु', 'bangalore'],
    ['mangaluru', 'Mangaluru', 'ಮಂಗಳೂರು', 'मंगलुरु', 'mangalore'],
    ['shivamogga', 'Shivamogga', 'ಶಿವಮೊಗ್ಗ', 'शिवमोग्गा', 'shimoga'],
    ['hassan', 'Hassan', 'ಹಾಸನ', 'हासन'],
  ],
  role: [
    ['owner', 'Own land', 'ಸ್ವಂತ', 'अपनी', 'own', 'my', 'ನನ್ನ', 'अपना', 'मेरी'],
    ['tenant', 'Rented land', 'ಗುತ್ತಿಗೆ', 'किराये', 'lease', 'rent', 'tenant', 'ಬಾಡಿಗೆ', 'किराए', 'पट्टे'],
  ],
  crop: [
    ['paddy', 'Paddy', 'ಭತ್ತ', 'धान', 'rice', 'ಅಕ್ಕಿ', 'चावल'],
    ['wheat', 'Wheat', 'ಗೋಧಿ', 'गेहूं', 'गेहूँ'],
    ['ragi', 'Ragi / Millets', 'ರಾಗಿ / ಸಿರಿಧಾನ್ಯ', 'रागी / बाजरा', 'ragi', 'millet', 'millets', 'jowar', 'bajra', 'ರಾಗಿ', 'ಸಿರಿಧಾನ್ಯ', 'ಜೋಳ', 'ಸಜ್ಜೆ', 'रागी', 'बाजरा', 'ज्वार'],
    ['maize', 'Maize', 'ಮೆಕ್ಕೆಜೋಳ', 'मक्का', 'corn'],
    ['sugarcane', 'Sugarcane', 'ಕಬ್ಬು', 'गन्ना'],
    ['cotton', 'Cotton', 'ಹತ್ತಿ', 'कपास'],
    ['tur', 'Tur dal', 'ತೊಗರಿ', 'अरहर', 'toor', 'arhar'],
  ],
  water: [
    ['rainfed', 'Rainfed / Dryland', 'ಮಳೆಯಾಶ್ರಿತ', 'वर्षा आधारित', 'rain', 'dry', 'dryland', 'ಮಳೆ', 'ಮಳೆಯಾಶ್ರಿತ', 'बारिश', 'वर्षा'],
    ['irrigated', 'Borewell / Canal', 'ನೀರಾವರಿ / ಬೋರ್‌ವೆಲ್', 'सिंचाई / बोरवेल', 'borewell', 'canal', 'irrigated', 'pump', 'ನೀರಾವರಿ', 'ಬೋರ್‌ವೆಲ್', 'ಬೋರ್', 'सिंचाई', 'बोरवेल', 'नहर'],
  ],
  bank: [
    ['yes', 'Yes', 'ಹೌದು', 'हाँ', 'yes', 'yeah', 'yep', 'ok', 'okay', 'correct', 'right', 'sure', 'haan', 'हां', 'ಇದೆ', 'ಹೌದ್', 'ಸರಿ', 'sari', 'haudu', 'houdu', 'जी', 'सही', 'ठीक', 'ji', 'ha'],
    ['no', 'No', 'ಇಲ್ಲ', 'नहीं', 'nahi', 'nahin', 'no', 'nope', 'wrong', 'illa', 'ಬೇಡ', 'गलत'],
  ],
  fruits: [
    ['yes', 'Yes, I have it', 'ಹೌದು, ಇದೆ', 'हाँ, है', 'yes', 'yeah', 'ok', 'haan', 'हाँ', 'ಹೌದು', 'ಇದೆ', 'ha'],
    ['no', 'No / Not sure', 'ಇಲ್ಲ / ಗೊತ್ತಿಲ್ಲ', 'नहीं / पता नहीं', 'no', 'not sure', 'nahi', 'नहीं', 'ಇಲ್ಲ', 'ಗೊತ್ತಿಲ್ಲ'],
  ],
  tax: [
    ['no', 'No', 'ಇಲ್ಲ', 'नहीं', 'no', 'nahi', 'nahin', 'ಇಲ್ಲ', 'illa'],
    ['yes', 'Yes', 'ಹೌದು', 'हाँ', 'yes', 'haan', 'ಹೌದು', 'ha'],
  ],
}

const NUM = {
  one: 1, two: 2, three: 3, four: 4, five: 5, six: 6, seven: 7, eight: 8, nine: 9, ten: 10,
  ಒಂದು: 1, ಎರಡು: 2, ಮೂರು: 3, ನಾಲ್ಕು: 4, ಐದು: 5, ಆರು: 6, ಏಳು: 7, ಎಂಟು: 8, ಒಂಬತ್ತು: 9, ಹತ್ತು: 10,
  एक: 1, दो: 2, तीन: 3, चार: 4, पांच: 5, पाँच: 5, छह: 6, सात: 7, आठ: 8, नौ: 9, दस: 10,
}

function hasAlias(t, alias) {
  const a = alias.toLowerCase()
  if (/^[a-z]{1,3}$/.test(a)) return new RegExp(`\\b${a}\\b`).test(t)
  return t.includes(a)
}

function match(type, text) {
  const t = text.toLowerCase()
  const hit = OPTS[type].find((o) => o.slice(1).some((s) => hasAlias(t, s)))
  return hit ? hit[0] : null
}

function parseLand(text) {
  const t = text.toLowerCase()
  const m = t.match(/\d+(\.\d+)?/)
  let n = m ? parseFloat(m[0]) : null
  if (n == null) { const w = Object.keys(NUM).find((k) => t.includes(k)); n = w ? NUM[w] : null }
  if (n == null || n <= 0) return null
  if (/gunta|ಗುಂಟೆ|गुंटा/.test(t)) n = n / 40
  else if (/hectare|ಹೆಕ್ಟೇರ್|हेक्टेयर/.test(t)) n = n * 2.47
  return Math.round(n * 100) / 100
}

export const parse = (q, text) => (q === 'land' ? parseLand(text) : match(q, text))
export const yesNo = (text) => match('bank', text)

export function show(q, v, lang) {
  if (q === 'land') return `${v} ${T[lang].ui.acres}`
  const i = { en: 1, kn: 2, hi: 3 }[lang]
  return OPTS[q].find((o) => o[0] === v)?.[i] ?? String(v)
}

// Returns outcome: eligible | maybe | no, plus a reason key. The first failed rule wins.
export function evaluate(a) {
  return SCHEMES.map((s) => {
    let outcome = 'eligible', reason = 'ok'
    for (const rule of s.rules) {
      const fail =
        (rule === 'owner' && a.role !== 'owner' && 'owner') ||
        (rule === 'bank' && a.bank !== 'yes' && 'bank') ||
        (rule === 'land5' && a.land > 5 && 'land') ||
        (rule === 'notTax' && a.tax === 'yes' && 'tax') ||
        (rule === 'millet' && a.crop !== 'ragi' && 'millet') ||
        (rule === 'rainfed' && a.water !== 'rainfed' && 'rainfed')
      if (fail) { outcome = 'no'; reason = fail; break }
    }
    if (outcome === 'eligible' && s.tenantMaybe && a.role === 'tenant') { outcome = 'maybe'; reason = 'tenant' }
    if (outcome === 'eligible' && s.needsFruits && a.fruits !== 'yes') { outcome = 'maybe'; reason = 'fruits' }
    return { ...s, outcome, reason }
  })
}
