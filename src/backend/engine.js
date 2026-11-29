import SCHEMES from './data/schemes.json' with { type: 'json' }
import { T } from '../frontend/i18n.js'

export { SCHEMES }
export const Q = ['state', 'district', 'land', 'role', 'crop', 'water', 'bank', 'stateId', 'tax']

export const STATE_DISTRICTS = {
  karnataka: [
    ['belagavi', 'Belagavi', 'ಬೆಳಗಾವಿ', 'बेलगावी', 'belgaum'],
    ['dharwad', 'Dharwad', 'ಧಾರವಾಡ', 'धारवाड़', 'धारवाड'],
    ['mysuru', 'Mysuru', 'ಮೈಸೂರು', 'मैसूर', 'mysore'],
    ['mandya', 'Mandya', 'ಮಂಡ್ಯ', 'मांड್ಯಾ'],
    ['tumakuru', 'Tumakuru', 'ತುಮಕೂರು', 'तुमकुरु', 'tumkur'],
    ['raichur', 'Raichur', 'ರಾಯಚೂರು', 'रायचूर'],
    ['kalaburagi', 'Kalaburagi', 'ಕಲಬುರಗಿ', 'कलबुर्गी', 'gulbarga'],
    ['ballari', 'Ballari', 'ಬಳ್ಳಾರಿ', 'बल्लारी', 'bellary'],
    ['bengaluru', 'Bengaluru', 'ಬೆಂಗಳೂರು', 'बेंगलुरु', 'bengaluru', 'bangalore', 'ಬೆಂಗಳೂರ್'],
    ['mangaluru', 'Mangaluru', 'ಮಂಗಳೂರು', 'मंगलुरु', 'mangalore'],
    ['shivamogga', 'Shivamogga', 'ಶಿವಮೊಗ್ಗ', 'शिवमोग्गा', 'shimoga'],
    ['hassan', 'Hassan', 'ಹಾಸನ', 'हासन'],
    ['other_district', 'Other District', 'ಇತರ ಜಿಲ್ಲೆ', 'अन्य जिला', 'other', 'local'],
  ],
  maharashtra: [
    ['pune', 'Pune', 'ಪುಣೆ', 'पुणे', 'pune', 'poona'],
    ['nagpur', 'Nagpur', 'ನಾಗಪುರ', 'नागपुर', 'nagpur'],
    ['nashik', 'Nashik', 'ನಾಸಿಕ್', 'नासिक', 'nashik', 'nasik'],
    ['chhatrapati_sambhajinagar', 'Chh. Sambhajinagar', 'ಛತ್ರಪತಿ ಸಂಭಾಜಿನಗರ', 'छ. संभाजीनगर', 'aurangabad', 'sambhajinagar'],
    ['kolhapur', 'Kolhapur', 'ಕೊಲ್ಹಾಪುರ', 'कोल्हापुर', 'kolhapur'],
    ['solapur', 'Solapur', 'ಸೋಲಾಪುರ', 'सोलापुर', 'solapur', 'sholapur'],
    ['amravati', 'Amravati', 'ಅಮರಾವತಿ', 'अमरावती', 'amravati'],
    ['nanded', 'Nanded', 'ನಾಂದೇಡ್', 'नांदेड़', 'nanded'],
    ['ahmednagar', 'Ahilyanagar', 'ಅಹಿಲ್ಯಾನಗರ', 'अहिल्यानगर', 'ahmednagar', 'nagar'],
    ['satara', 'Satara', 'ಸತಾರಾ', 'सतारा', 'satara'],
    ['other_district', 'Other District', 'ಇತರ ಜಿಲ್ಲೆ', 'अन्य जिला', 'other', 'local'],
  ],
  madhya_pradesh: [
    ['indore', 'Indore', 'ಇಂದೋರ್', 'इंदौर', 'indore'],
    ['bhopal', 'Bhopal', 'ಭೋಪಾಲ್', 'भोपाल', 'bhopal'],
    ['jabalpur', 'Jabalpur', 'ಜಬಲ್ಪುರ', 'जबलपुर', 'jabalpur'],
    ['gwalior', 'Gwalior', 'ಗ್ವಾಲಿಯರ್', 'ग्वालियर', 'gwalior'],
    ['ujjain', 'Ujjain', 'ಉಜ್ಜಯಿನಿ', 'उज्जैन', 'ujjain'],
    ['sagar', 'Sagar', 'ಸಾಗರ', 'सागर', 'sagar'],
    ['rewa', 'Rewa', 'ರೇವಾ', 'रीवा', 'rewa'],
    ['khargone', 'Khargone', 'ಖಾರ್ಗೋನೆ', 'खरगोन', 'khargone'],
    ['other_district', 'Other District', 'ಇತರ ಜಿಲ್ಲೆ', 'अन्य जिला', 'other', 'local'],
  ],
  uttar_pradesh: [
    ['lucknow', 'Lucknow', 'ಲಕ್ನೋ', 'लखनऊ', 'lucknow'],
    ['varanasi', 'Varanasi', 'ವಾರಣಾಸಿ', 'वाराणसी', 'varanasi', 'banaras', 'kashi'],
    ['prayagraj', 'Prayagraj', 'ಪ್ರಯಾಗರಾಜ್', 'प्रयागराज', 'prayagraj', 'allahabad'],
    ['kanpur', 'Kanpur', 'ಕಾನ್ಪುರ', 'कानपुर', 'kanpur'],
    ['gorakhpur', 'Gorakhpur', 'ಗೋರಖ್‌ಪುರ', 'गोरखपुर', 'gorakhpur'],
    ['agra', 'Agra', 'ಆಗ್ರಾ', 'आगरा', 'agra'],
    ['meerut', 'Meerut', 'ಮೀರತ್', 'मेरठ', 'meerut'],
    ['bareilly', 'Bareilly', 'ಬರೇಲಿ', 'बरेली', 'bareilly'],
    ['other_district', 'Other District', 'ಇತರ ಜಿಲ್ಲೆ', 'अन्य जिला', 'other', 'local'],
  ],
  andhra_telangana: [
    ['hyderabad', 'Hyderabad', 'ಹೈದರಾಬಾದ್', 'हैदराबाद', 'hyderabad', 'hyd'],
    ['visakhapatnam', 'Visakhapatnam', 'ವಿಶಾಖಪಟ್ಟಣ', 'विशाखापट्टनम', 'vizag', 'visakhapatnam'],
    ['vijayawada', 'Vijayawada', 'ವಿಜಯವಾಡ', 'विजयवाड़ा', 'vijayawada'],
    ['guntur', 'Guntur', 'ಗುಂಟೂರು', 'गुंटूर', 'guntur'],
    ['warangal', 'Warangal', 'ವರಂಗಲ್', 'वारंगल', 'warangal'],
    ['tirupati', 'Tirupati', 'ತಿರುಪತಿ', 'तिरुपति', 'tirupati'],
    ['kurnool', 'Kurnool', 'ಕರ್ನೂಲ್', 'कुरनूल', 'kurnool'],
    ['other_district', 'Other District', 'ಇತರ ಜಿಲ್ಲೆ', 'अन्य जिला', 'other', 'local'],
  ],
  odisha: [
    ['cuttack', 'Cuttack', 'ಕಟಕ್', 'कटक', 'cuttack'],
    ['bhubaneswar', 'Bhubaneswar / Khordha', 'ಭುವನೇಶ್ವರ', 'भुवनेश्वर', 'bhubaneswar', 'khordha'],
    ['sambalpur', 'Sambalpur', 'ಸಂಬಲ್ಪುರ', 'संबलपुर', 'sambalpur'],
    ['ganjam', 'Ganjam', 'ಗಂಜಾಂ', 'गंजाम', 'ganjam', 'berhampur'],
    ['balasore', 'Balasore', 'ಬಾಲಸೋರ್', 'बालासोर', 'balasore'],
    ['puri', 'Puri', 'ಪುರಿ', 'पुरी', 'puri'],
    ['other_district', 'Other District', 'ಇತರ ಜಿಲ್ಲೆ', 'अन्य जिला', 'other', 'local'],
  ],
  tamil_nadu: [
    ['coimbatore', 'Coimbatore', 'ಕೊಯಮತ್ತೂರು', 'कोयंबटूर', 'coimbatore', 'kovai'],
    ['madurai', 'Madurai', 'ಮಧುರೈ', 'मदुरै', 'madurai'],
    ['chennai', 'Chennai', 'ಚೆನ್ನೈ', 'चेन्नई', 'chennai', 'madras'],
    ['tiruchirappalli', 'Tiruchirappalli', 'ತಿರುಚಿರಾಪಳ್ಳಿ', 'तिरुचिरापल्ली', 'trichy', 'tiruchi'],
    ['salem', 'Salem', 'ಸೇಲಂ', 'सेलम', 'salem'],
    ['thanjavur', 'Thanjavur', 'ತಂಜಾವೂರು', 'तंजावूर', 'thanjavur', 'tanjore'],
    ['erode', 'Erode', 'ಈರೋಡ್', 'ईरोड', 'erode'],
    ['other_district', 'Other District', 'ಇತರ ಜಿಲ್ಲೆ', 'अन्य जिला', 'other', 'local'],
  ],
  other_state: [
    ['central_district', 'Main / District HQ', 'ಮುಖ್ಯ ಜಿಲ್ಲೆ', 'मुख्य ज़िला', 'main', 'headquarters'],
    ['rural_district', 'Rural District', 'ಗ್ರಾಮೀಣ ಜಿಲ್ಲೆ', 'ग्रामीण ज़िला', 'rural'],
    ['other_district', 'Other District', 'ಇತರ ಜಿಲ್ಲೆ', 'अन्य जिला', 'other', 'local'],
  ],
}

const ALL_DISTRICTS = []
const seenDistrictIds = new Set()
for (const list of Object.values(STATE_DISTRICTS)) {
  for (const item of list) {
    if (!seenDistrictIds.has(item[0])) {
      seenDistrictIds.add(item[0])
      ALL_DISTRICTS.push(item)
    }
  }
}

// [id, English, Kannada, Hindi, ...extra spoken aliases]
export const OPTS = {
  state: [
    ['karnataka', 'Karnataka', 'ಕರ್ನಾಟಕ', 'कर्नाटक', 'karnataka', 'kar'],
    ['maharashtra', 'Maharashtra', 'ಮಹಾರಾಷ್ಟ್ರ', 'महाराष्ट्र', 'maharashtra', 'maha'],
    ['madhya_pradesh', 'Madhya Pradesh', 'ಮಧ್ಯಪ್ರದೇಶ', 'मध्य प्रदेश', 'mp', 'madhya pradesh', 'madhyapradesh'],
    ['andhra_telangana', 'Andhra / Telangana', 'ಆಂಧ್ರ / ತೆಲಂಗಾಣ', 'आंध्र / तेलंगाना', 'andhra', 'telangana', 'ap', 'ts', 'hyderabad'],
    ['uttar_pradesh', 'Uttar Pradesh', 'ಉತ್ತರ ಪ್ರದೇಶ', 'उत्तर प्रदेश', 'up', 'uttar pradesh', 'uttarpradesh'],
    ['odisha', 'Odisha', 'ಒಡಿಶಾ', 'ओडिशा', 'odisha', 'orissa'],
    ['tamil_nadu', 'Tamil Nadu', 'ತಮಿಳುನಾಡು', 'तमिलनाडु', 'tamil nadu', 'tamilnadu', 'tn'],
    ['other_state', 'Other State', 'ಇತರ ರಾಜ್ಯ', 'अन्य राज्य', 'other', 'others', 'any'],
  ],
  district: ALL_DISTRICTS,
  role: [
    ['owner', 'Own land', 'ಸ್ವಂತ', 'अपनी', 'own', 'my', 'ನನ್ನ', 'ನಮ್ದು', 'ನಮ್ಮದೇ', 'अपना', 'मेरी', 'खुद'],
    ['tenant', 'Rented land', 'ಗುತ್ತಿಗೆ', 'किराये', 'lease', 'rent', 'tenant', 'ಬಾಡಿಗೆ', 'किराए', 'पट्टे', 'बटाईदार'],
  ],
  crop: [
    ['paddy', 'Paddy / Rice', 'ಭತ್ತ / ಅಕ್ಕಿ', 'धान / चावल', 'rice', 'paddy', 'ಭತ್ತ', 'ಅಕ್ಕಿ', 'चावल', 'धान'],
    ['wheat', 'Wheat', 'ಗೋಧಿ', 'गेहूं', 'wheat', 'ಗೋಧಿ', 'गेहूं', 'गेहूँ'],
    ['ragi', 'Ragi / Millets', 'ರಾಗಿ / ಸಿರಿಧಾನ್ಯ', 'रागी / बाजरा', 'ragi', 'millet', 'millets', 'jowar', 'bajra', 'ರಾಗಿ', 'ಸಿರಿಧಾನ್ಯ', 'ಜೋಳ', 'ಸಜ್ಜೆ', 'रागी', 'बाजरा', 'ज्वार'],
    ['maize', 'Maize / Corn', 'ಮೆಕ್ಕೆಜೋಳ', 'मक्का', 'corn', 'maize', 'ಮೆಕ್ಕೆಜೋಳ', 'ಜೋಳ', 'मक्का'],
    ['sugarcane', 'Sugarcane', 'ಕಬ್ಬು', 'गन्ना', 'sugarcane', 'sugar', 'ಕಬ್ಬು', 'गन्ना'],
    ['cotton', 'Cotton', 'ಹತ್ತಿ', 'कपास', 'cotton', 'ಹತ್ತಿ', 'कपास'],
    ['tur', 'Pulses / Dal', 'ಬೇಳೆಕಾಳು / ತೊಗರಿ', 'दाल / अरहर', 'toor', 'tur', 'dal', 'pulses', 'ತೊಗರಿ', 'ಬೇಳೆ', 'अरहर', 'दाल', 'चना'],
    ['other_crop', 'Vegetables / Fruits / Other', 'ತರಕಾರಿ / ಹಣ್ಣು / ಇತರೆ', 'सब्जी / फल / अन्य', 'vegetable', 'fruit', 'other', 'ತರಕಾರಿ', 'ಹಣ್ಣು', 'सब्जी', 'फल'],
  ],
  water: [
    ['rainfed', 'Rainfed / Dryland', 'ಮಳೆಯಾಶ್ರಿತ', 'वर्षा आधारित', 'rain', 'dry', 'dryland', 'ಮಳೆ', 'ಮಳೆಯಾಶ್ರಿತ', 'ಖುಷ್ಕಿ', 'barish', 'बारिश', 'वर्षा'],
    ['irrigated', 'Borewell / Canal', 'ನೀರಾವರಿ / ಬೋರ್‌ವೆಲ್', 'सिंचाई / बोरवेल', 'borewell', 'canal', 'irrigated', 'pump', 'ನೀರಾವರಿ', 'ಬೋರ್‌ವೆಲ್', 'ಬೋರ್', 'ತೋಟ', 'सिंचाई', 'बोरवेल', 'नहर'],
  ],
  bank: [
    ['yes', 'Yes', 'ಹೌದು', 'हाँ', 'yes', 'yeah', 'yep', 'ok', 'okay', 'correct', 'right', 'sure', 'haan', 'हां', 'ಇದೆ', 'ಹೌದ್', 'ಸರಿ', 'sari', 'haudu', 'houdu', 'जी', 'सही', 'ठीक', 'ji', 'ha'],
    ['no', 'No', 'ಇಲ್ಲ', 'नहीं', 'nahi', 'nahin', 'no', 'nope', 'wrong', 'illa', 'ಬೇಡ', 'गलत'],
  ],
  stateId: [
    ['yes', 'Yes, I have it', 'ಹೌದು, ಇದೆ', 'हाँ, है', 'yes', 'yeah', 'ok', 'haan', 'हाँ', 'ಹೌದು', 'ಇದೆ', 'ha', 'fruits', 'krushak', 'id'],
    ['no', 'No / Not sure', 'ಇಲ್ಲ / ಗೊತ್ತಿಲ್ಲ', 'नहीं / पता नहीं', 'no', 'not sure', 'nahi', 'नहीं', 'ಇಲ್ಲ', 'ಗೊತ್ತಿಲ್ಲ'],
  ],
  tax: [
    ['no', 'No', 'ಇಲ್ಲ', 'नहीं', 'no', 'nahi', 'nahin', 'ಇಲ್ಲ', 'illa', 'ना'],
    ['yes', 'Yes', 'ಹೌದು', 'हाँ', 'yes', 'haan', 'ಹೌದು', 'ha', 'हां'],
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
  else if (/bigha|ವಿಘ|बीघा/.test(t)) n = n * 0.62
  else if (/hectare|ಹೆಕ್ಟೇರ್|हेक्टेयर/.test(t)) n = n * 2.47
  return Math.round(n * 100) / 100
}

export function getOptions(q, answers = {}) {
  if (q === 'district') {
    const s = answers.state || 'karnataka'
    return STATE_DISTRICTS[s] || STATE_DISTRICTS.other_state || OPTS.district
  }
  return OPTS[q] || []
}

export function parse(q, text, state) {
  if (q === 'land') return parseLand(text)
  if (q === 'district' && state && STATE_DISTRICTS[state]) {
    const t = text.toLowerCase()
    const hitState = STATE_DISTRICTS[state].find((o) => o.slice(1).some((s) => hasAlias(t, s)))
    if (hitState) return hitState[0]
  }
  return match(q, text)
}

export const yesNo = (text) => match('bank', text)

export function show(q, v, lang) {
  if (q === 'land') return `${v} ${T[lang]?.ui?.acres || 'acres'}`
  const i = { en: 1, kn: 2, hi: 3 }[lang] || 1
  return OPTS[q]?.find((o) => o[0] === v)?.[i] ?? String(v)
}

// Returns outcome: eligible | maybe | no, plus a reason key.
// Distinguishes national Central schemes and the farmer's specific State schemes.
export function evaluate(a) {
  const userState = a.state || 'other_state'
  return SCHEMES
    .filter((s) => s.scope === 'central' || s.state === userState)
    .map((s) => {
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
      if (outcome === 'eligible' && s.needsStateId && a.stateId !== 'yes') { outcome = 'maybe'; reason = 'stateId' }
      return { ...s, outcome, reason }
    })
}
