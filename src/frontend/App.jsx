import { useRef, useState } from 'react'
import { LANGS, T } from './i18n.js'
import { OPTS, Q, parse, show, evaluate, yesNo, getOptions } from '../backend/engine.js'
import { say, listen, canListen, hasVoiceFor, stopSpeaking } from '../backend/speech.js'
import './styles.css'

const LI = { en: 1, kn: 2, hi: 3 }
const LANG_SUB = { en: 'English', kn: 'Kannada · ಕನ್ನಡ', hi: 'Hindi · हिन्दी' }

function MicIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <rect x="9" y="2" width="6" height="11" rx="3" />
      <path d="M5 10a7 7 0 0 0 14 0" />
      <line x1="12" y1="17" x2="12" y2="21" />
      <line x1="8" y1="21" x2="16" y2="21" />
    </svg>
  )
}

function SpeakerIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5" />
      <path d="M15.54 8.46a5 5 0 0 1 0 7.07" />
      <path d="M19.07 4.93a10 10 0 0 1 0 14.14" />
    </svg>
  )
}

function ArrowRightIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" className="lang-arrow" aria-hidden="true">
      <path d="M5 12h14" />
      <path d="m12 5 7 7-7 7" />
    </svg>
  )
}

function ChevronIcon({ open }) {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" className={'chevron' + (open ? ' open' : '')} aria-hidden="true">
      <path d="m6 9 6 6 6-6" />
    </svg>
  )
}

function PrinterIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <polyline points="6 9 6 2 18 2 18 9" />
      <path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2" />
      <rect x="6" y="14" width="12" height="8" />
    </svg>
  )
}

function DhwaniLogo({ size = 24 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 48 48" fill="none" aria-hidden="true" className="dhwani-logo">
      <defs>
        <linearGradient id="dhwaniGold" x1="0%" y1="100%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#f59e0b" />
          <stop offset="100%" stopColor="#fbbf24" />
        </linearGradient>
      </defs>
      <path d="M10 39 Q24 35 38 39" stroke="#34d399" strokeWidth="2.2" strokeLinecap="round" />
      <path d="M18 37 C18 28 19 18 20 11" stroke="url(#dhwaniGold)" strokeWidth="2.5" strokeLinecap="round" />
      <path d="M18 30 C12 28 11 22 17 21 C18 25 18 28 18 30 Z" fill="url(#dhwaniGold)" />
      <path d="M19 25 C25 23 26 17 20 16 C19 20 19 23 19 25 Z" fill="url(#dhwaniGold)" />
      <path d="M19 18 C14 16 14 12 19 11 C19.5 14 19.5 16 19 18 Z" fill="url(#dhwaniGold)" />
      <path d="M20 12 C19.5 8 20.5 5 21 5 C21.5 5 22.5 8 22 12 Z" fill="url(#dhwaniGold)" />
      <path d="M27 20 A 5.5 5.5 0 0 1 27 28" stroke="#ffffff" strokeWidth="2.5" strokeLinecap="round" />
      <path d="M32 16 A 10.5 10.5 0 0 1 32 32" stroke="#ffffff" strokeWidth="2.5" strokeLinecap="round" strokeOpacity="0.9" />
      <path d="M37 12 A 15.5 15.5 0 0 1 37 36" stroke="#ffffff" strokeWidth="2.5" strokeLinecap="round" strokeOpacity="0.75" />
    </svg>
  )
}

function TopBar({ onRestart, restartLabel }) {
  return (
    <header className="topbar">
      <div className="brand">
        <span className="brand-mark" aria-hidden="true"><DhwaniLogo size={22} /></span>
        <span className="brand-title">Kisan Dhwani</span>
      </div>
      {onRestart ? (
        <button type="button" className="ghost" onClick={onRestart}>{restartLabel}</button>
      ) : (
        <span className="topbar-meta">ಕನ್ನಡ · हिन्दी · English</span>
      )}
    </header>
  )
}

export default function App() {
  const [lang, setLang] = useState(null)
  const [stage, setStage] = useState('lang')
  const [step, setStep] = useState(0)
  const [answers, setAnswers] = useState({})
  const [heard, setHeard] = useState('')
  const [busy, setBusy] = useState('')
  const [results, setResults] = useState([])
  const [open, setOpen] = useState(null)
  const [filter, setFilter] = useState('all')
  const [land, setLand] = useState({ n: '', unit: 'acres' })
  const [rem, setRem] = useState({ stage: 0, phone: '' })
  const [noTts, setNoTts] = useState(false)
  const [speakingLang, setSpeakingLang] = useState(null)
  const run = useRef(0)
  const t = (lang && T[lang]) ? T[lang] : T.en

  // One question: speak it, listen, repeat the answer back, wait for yes/no. Tap buttons can interrupt at any time.
  async function ask(i, ans, l, skipSpeak = false) {
    const id = ++run.current, c = LANGS[l].code, L = T[l]
    setStep(i); setAnswers(ans); setHeard('')
    if (i >= Q.length) {
      const res = evaluate(ans)
      setResults(res); setStage('results'); setOpen(res[0]?.id ?? null)
      const n = (k) => res.filter((r) => r.outcome === k).length
      const lines = res.map((r) => `${r.name}. ${L.outcome[r.outcome]}. ${L.reason[r.reason]}`)
      setBusy('speak'); await say([L.summary(n('eligible'), n('maybe'), n('no')), ...lines].join(' '), c); setBusy('')
      return
    }
    if (!skipSpeak) {
      setBusy('speak'); await say(L.q[Q[i]], c); setBusy('')
    }
    if (!canListen || id !== run.current) return
    for (let k = 0; k < 2; k++) {
      try {
        setBusy('listen'); const a = await listen(c); setBusy('')
        if (id !== run.current) return
        setHeard(a.text)
        const v = parse(Q[i], a.text, ans.state)
        if (v == null) {
          setBusy('speak'); await say(L.didNotUnderstand(a.text, L.hint[Q[i]]), c); setBusy('')
          continue
        }
        setBusy('speak'); await say(L.confirm(show(Q[i], v, l)), c)
        setBusy('listen'); const b = await listen(c); setBusy('')
        if (id !== run.current) return
        setHeard(b.text)
        const yn = yesNo(b.text)
        if (yn === 'yes') return ask(i + 1, { ...ans, [Q[i]]: v }, l)
        if (yn === 'no') {
          setBusy('speak'); await say(L.q[Q[i]], c); setBusy('')
          continue
        }
        setBusy('speak'); await say(L.didNotUnderstand(b.text, L.hint.yesNo), c); setBusy('')
      } catch {
        setBusy('')
        if (id !== run.current) return
        setBusy('speak'); await say(L.noHear, c); setBusy('')
      }
    }
  }

  function begin(l) {
    run.current++
    const id = run.current
    const c = LANGS[l].code
    const L = T[l]

    // Initialize all ask-stage state immediately so question 0 is ready on millisecond 0
    setSpeakingLang(l)
    setLang(l)
    setStage('ask')
    setStep(0)
    setAnswers({})
    setHeard('')
    setNoTts(false)
    setBusy('speak')

    hasVoiceFor(c).then((ok) => {
      if (id === run.current) setNoTts(!ok)
    })

    // Speak introductory welcome and first question seamlessly in one flow
    const firstSpeech = `${L.hello} ${L.q[Q[0]]}`
    say(firstSpeech, c).then(() => {
      if (id === run.current) {
        setBusy('')
        setSpeakingLang(null)
        // Transition directly into listening cycle for question 0 without delay
        ask(0, {}, l, true)
      }
    })
  }
  function pick(v) {
    run.current++; stopSpeaking()
    ask(step + 1, { ...answers, [Q[step]]: v }, lang)
  }
  function restart() {
    run.current++; stopSpeaking()
    setStage('lang'); setLang(null); setSpeakingLang(null); setBusy(''); setHeard(''); setAnswers({}); setResults([]); setOpen(null); setFilter('all')
    setLand({ n: '', unit: 'acres' }); setRem({ stage: 0, phone: '' })
  }
  function goBack() {
    if (step <= 0) {
      restart()
      return
    }
    run.current++; stopSpeaking()
    const prevStep = step - 1
    const prevQ = Q[prevStep]
    const updated = { ...answers }
    delete updated[prevQ]
    setAnswers(updated)
    ask(prevStep, updated, lang)
  }
  function jumpTo(i) {
    if (i >= step) return
    run.current++; stopSpeaking()
    const updated = { ...answers }
    for (let k = i; k < Q.length; k++) {
      delete updated[Q[k]]
    }
    setAnswers(updated)
    ask(i, updated, lang)
  }
  function retryVoice() {
    if (!canListen) return
    stopSpeaking()
    ask(step, answers, lang)
  }
  function pickLand() {
    const n = parseFloat(land.n)
    if (n > 0) pick(Math.round((land.unit === 'guntas' ? n / 40 : n) * 100) / 100)
  }

  if (stage === 'lang') {
    return (
      <main className="wrap">
        <TopBar />
        <section className="hero">
          <h1 className="title">Check government farm schemes by voice</h1>
          <p className="sub">Answer eight quick questions in your language. Get scheme eligibility, required documents, and a printable checklist.</p>
        </section>
        <div className="langs">
          {Object.entries(LANGS).map(([k, v]) => (
            <button key={k} type="button" className={'lang' + (speakingLang === k ? ' speaking' : '')} onClick={() => begin(k)}>
              <span className="lang-main">
                <span className="lang-name">{v.label}</span>
                <span className="lang-meta">{LANG_SUB[k]}</span>
              </span>
              {speakingLang === k ? (
                <span className="lang-speak-badge">
                  <SpeakerIcon />
                  <span className="eq" aria-hidden="true"><i /><i /><i /></span>
                </span>
              ) : (
                <ArrowRightIcon />
              )}
            </button>
          ))}
        </div>
        <section className="steps-strip" aria-label="How it works">
          <div className="step-item">
            <div className="step-num">01</div>
            <p className="step-title">Speak or tap</p>
            <p className="step-desc">Voice questions with tap buttons as fallback</p>
          </div>
          <div className="step-item">
            <div className="step-num">02</div>
            <p className="step-title">Rules-checked</p>
            <p className="step-desc">Clear eligible, maybe, or not-eligible status</p>
          </div>
          <div className="step-item">
            <div className="step-num">03</div>
            <p className="step-title">Ready to apply</p>
            <p className="step-desc">Documents list, apply link, and print card</p>
          </div>
        </section>
      </main>
    )
  }

  if (stage === 'ask') {
    const q = Q[step] || Q[0]
    const voiceLabel = busy === 'listen' ? t.ui.listening : busy === 'speak' ? t.ui.speaking : t.ui.tapSpeak
    const trail = Q.slice(0, step).filter((k) => answers[k] != null)
    return (
      <main className="wrap">
        <TopBar onRestart={restart} restartLabel={t.ui.restart} />
        <div className="nav-row">
          <button type="button" className="ghost back-btn" onClick={goBack}>
            ← {t.ui.back}
          </button>
          <span className="progress-label">{step + 1} / {Q.length}</span>
        </div>
        <div className="progress">
          <div className="progress-bars">{Q.map((_, i) => <i key={i} className={i <= step ? 'on' : ''} />)}</div>
        </div>
        {trail.length > 0 && (
          <div className="answered-trail">
            {trail.map((k, idx) => (
              <button key={k} type="button" className="trail-pill clickable" onClick={() => jumpTo(idx)} title={t.ui.back}>
                <span>{show(k, answers[k], lang)}</span>
                <span className="trail-edit">✎</span>
              </button>
            ))}
          </div>
        )}
        <section className="ask-card">
          <button type="button" className={'voice-bar ' + busy} onClick={retryVoice} disabled={!canListen || busy === 'listen'} aria-live="polite">
            {busy === 'speak' ? <SpeakerIcon /> : <MicIcon />}
            <span className="eq" aria-hidden="true"><i /><i /><i /></span>
            <span>{voiceLabel}</span>
          </button>
          <h2 className="q">{t.q[q]}</h2>
          {heard && <p className="heard">{t.ui.heard}: “{heard}”</p>}
          {q === 'land' ? (
            <div className="landrow">
              <input type="number" min="0" step="0.5" inputMode="decimal" value={land.n} aria-label={t.q.land}
                onChange={(e) => setLand({ ...land, n: e.target.value })}
                onKeyDown={(e) => e.key === 'Enter' && pickLand()} />
              <select value={land.unit} onChange={(e) => setLand({ ...land, unit: e.target.value })}>
                <option value="acres">{t.ui.acres}</option>
                <option value="guntas">{t.ui.guntas}</option>
              </select>
              <button type="button" className="chip go" onClick={pickLand}>{t.ui.ok}</button>
            </div>
          ) : (
            <div className="chips">
              {getOptions(q, answers).map((o) => (
                <button key={o[0]} type="button" className="chip" onClick={() => pick(o[0])}>{o[LI[lang] || 1]}</button>
              ))}
            </div>
          )}
          {!canListen && <p className="note">{t.ui.micBlocked}</p>}
          {noTts && <p className="note">{t.ui.noTtsVoice}</p>}
        </section>
      </main>
    )
  }

  const cnt = (k) => results.filter((r) => r.outcome === k).length
  const saveReminder = () => /^\d{10}$/.test(rem.phone) && setRem({ ...rem, stage: 3 })
  const districtLabel = answers.district ? show('district', answers.district, lang) : ''
  const stateLabel = answers.state ? show('state', answers.state, lang) : ''
  const districtEn = answers.district ? show('district', answers.district, 'en') : ''
  const stateEn = answers.state ? show('state', answers.state, 'en') : 'India'
  const locationText = districtEn ? `${districtEn}, ${stateEn}` : stateEn

  const mapQuery = (placeType) => {
    const q = placeType === 'bank' ? 'agricultural cooperative bank' : placeType === 'csc' ? 'Common Service Centre CSC Digital Seva' : 'Krishi Vigyan Kendra agriculture office Raitha Samparka Kendra'
    return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${q} near ${locationText}`)}`
  }
  return (
    <main className="wrap results">
      <TopBar onRestart={restart} restartLabel={t.ui.restart} />
      <section className="summary-box">
        <h2 className="q">{t.summary(cnt('eligible'), cnt('maybe'), cnt('no'))}</h2>
        <div className="stat-grid">
          <button type="button" className={'stat eligible clickable' + (filter === 'eligible' ? ' active' : '')} onClick={() => setFilter(filter === 'eligible' ? 'all' : 'eligible')}>
            <div className="stat-num">{cnt('eligible')}</div>
            <div className="stat-label">{t.outcome.eligible}</div>
          </button>
          <button type="button" className={'stat maybe clickable' + (filter === 'maybe' ? ' active' : '')} onClick={() => setFilter(filter === 'maybe' ? 'all' : 'maybe')}>
            <div className="stat-num">{cnt('maybe')}</div>
            <div className="stat-label">{t.outcome.maybe}</div>
          </button>
          <button type="button" className={'stat no clickable' + (filter === 'no' ? ' active' : '')} onClick={() => setFilter(filter === 'no' ? 'all' : 'no')}>
            <div className="stat-num">{cnt('no')}</div>
            <div className="stat-label">{t.outcome.no}</div>
          </button>
        </div>
        <div className="filter-bar">
          <button type="button" className={'filter-chip' + (filter === 'all' ? ' active' : '')} onClick={() => setFilter('all')}>
            {t.ui.allSchemes} ({results.length})
          </button>
          <button type="button" className={'filter-chip eligible' + (filter === 'eligible' ? ' active' : '')} onClick={() => setFilter('eligible')}>
            {t.outcome.eligible} ({cnt('eligible')})
          </button>
          <button type="button" className={'filter-chip maybe' + (filter === 'maybe' ? ' active' : '')} onClick={() => setFilter('maybe')}>
            {t.outcome.maybe} ({cnt('maybe')})
          </button>
          <button type="button" className={'filter-chip no' + (filter === 'no' ? ' active' : '')} onClick={() => setFilter('no')}>
            {t.outcome.no} ({cnt('no')})
          </button>
        </div>
      </section>
      {results.filter((r) => filter === 'all' || r.outcome === filter).map((r) => (
        <article key={r.id} className={'card ' + r.outcome}>
          <button className="head" onClick={() => setOpen(open === r.id ? null : r.id)} aria-expanded={open === r.id}>
            <b>{r.name}</b>
            <span className="head-right">
              <span className="tag">{t.outcome[r.outcome]}</span>
              <ChevronIcon open={open === r.id} />
            </span>
          </button>
          <p>{r.benefit ? `${r.benefit} — ` : ''}{t.reason[r.reason]}</p>
          {open === r.id && (
            <div className="more">
              <h3>{t.ui.documents}</h3>
              <ul className="docs-list">{r.docs.map((d) => <li key={d}>{t.docs[d]}</li>)}</ul>
              <div className="csc-tip">
                <span className="tip-badge">ℹ</span>
                <span>{t.ui.cscNote}</span>
              </div>
              <div className="meta-grid">
                <div className="meta-box">
                  <b>{t.ui.centre}{districtLabel ? ` (${districtLabel})` : ''}</b>
                  {t.ui.applyPlace[r.applyAt || 'rsk']}
                  <div>
                    <a className="map-link" href={mapQuery(r.applyAt || 'rsk')} target="_blank" rel="noreferrer">{t.ui.findNearest}</a>
                  </div>
                </div>
                <div className="meta-box">
                  <b>{t.ui.dept}</b>
                  {t.ui.applyPlace[r.applyAt || 'rsk']}
                </div>
              </div>
              <div className="portal-row">
                <span><b>{t.ui.apply}:</b> <a href={r.link} target="_blank" rel="noreferrer">{r.link}</a></span>
                <a className="chip" href={r.link} target="_blank" rel="noreferrer">{t.ui.openPortal}</a>
              </div>
              {!r.open && rem.stage === 0 && <button className="chip" onClick={() => setRem({ ...rem, stage: 1 })}>{t.ui.remind}</button>}
              {!r.open && rem.stage === 1 && (
                <div className="landrow">
                  <span>{t.ui.consent}</span>
                  <button className="chip go" onClick={() => setRem({ ...rem, stage: 2 })}>{t.ui.yes}</button>
                  <button className="chip" onClick={() => setRem({ stage: 0, phone: '' })}>{t.ui.no}</button>
                </div>
              )}
              {!r.open && rem.stage === 2 && (
                <div className="landrow">
                  <input inputMode="numeric" maxLength={10} placeholder={t.ui.phone} aria-label={t.ui.phone}
                    value={rem.phone} onChange={(e) => setRem({ ...rem, phone: e.target.value.replace(/\D/g, '') })} />
                  <button className="chip go" onClick={saveReminder}>{t.ui.save}</button>
                </div>
              )}
              {!r.open && rem.stage === 3 && (
                <p className="note">{t.ui.saved} {!import.meta.env.VITE_SMS_KEY && t.ui.keyNotSet}</p>
              )}
            </div>
          )}
        </article>
      ))}
      <div className="actions">
        <button className="chip go" onClick={() => window.print()}><PrinterIcon /><span>{t.ui.print}</span></button>
        <button className="ghost" onClick={restart}>{t.ui.restart}</button>
      </div>
      <section className="printonly">
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '12px' }}>
          <DhwaniLogo size={28} />
          <h1 style={{ margin: 0 }}>Kisan Dhwani</h1>
        </div>
        {results.filter((r) => r.outcome !== 'no').map((r) => (
          <div key={r.id}>
            <h2>{r.name}: {t.outcome[r.outcome]}</h2>
            <p>{t.ui.centre}: {t.ui.applyPlace[r.applyAt || 'rsk']}{districtLabel ? ` (${districtLabel}, ${stateLabel})` : ''} · {r.link}</p>
            <ul>{r.docs.map((d) => <li key={d}>{t.docs[d]}</li>)}</ul>
          </div>
        ))}
      </section>
    </main>
  )
}
