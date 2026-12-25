import { useEffect, useState } from 'react'
import { check, tokens, trainedOn } from '../lib/spam'
import { example, samples } from '../data/messages'

const LIMIT = 160 // one text message

// Cut the text into plain pieces and marked words. The word with the biggest push gets the full marker,
// weaker ones fade fast, and words that hardly count stay plain.
function pieces(text, terms) {
  const push = new Map(terms.map((t) => [t.term, t.push / t.tf]))
  const most = Math.max(0.3, ...[...push.values()].map(Math.abs))
  const out = []
  let from = 0
  for (const { raw, at, term } of tokens(text)) {
    if (at < from) continue
    const p = push.get(term) ?? 0
    const k = (Math.abs(p) / most) ** 1.8
    if (k < 0.15) continue
    if (at > from) out.push({ text: text.slice(from, at) })
    // an amount is marked whole: £500, not £
    const word = term === '(money)' ? text.slice(at).match(/^.\s?[\d.,]*\d|^./)[0] : raw
    out.push({ text: word, side: p > 0 ? 'spam' : 'real', k })
    from = at + word.length
  }
  out.push({ text: text.slice(from) })
  return out
}

const list = (words) => words.join(words.length > 2 ? ', ' : ' and ').replace(/, ([^,]*)$/, ' and $1')

function reading(text, { terms, score, known }) {
  if (!text.trim()) return { verdict: 'Nothing to check yet', why: 'Type a text message, or pick one of the examples.' }
  if (!known) return { verdict: 'Can’t tell', why: 'None of these words were in the sample texts it learned from. Try a longer message.' }
  const isSpam = score >= 0.5
  const percent = Math.min(99, Math.round((isSpam ? score : 1 - score) * 100))
  const said = new Map(tokens(text).map((t) => [t.term, t.term === '(money)' ? `the ${t.raw} sign` : `“${t.raw}”`]))
  const top = terms.filter((t) => t.push > 0 === isSpam).sort((a, b) => Math.abs(b.push) - Math.abs(a.push)).slice(0, 3).map((t) => said.get(t.term))
  return {
    verdict: `${isSpam ? 'Spam' : 'Not spam'}, ${percent}% sure`,
    why: `${list(top).replace(/^t/, 'T')} counted most.`,
  }
}

// Mounted in its own React root (main.jsx), because the page's root is emptied once the kit takes over.
export default function Checker() {
  const [text, setText] = useState(example)
  const [touched, setTouched] = useState(false)
  const result = check(text)
  const { verdict, why } = reading(text, result)
  const [spoken, setSpoken] = useState('')

  // a screen reader hears the verdict once the typing stops, not on every letter
  useEffect(() => {
    if (!touched) return
    const id = setTimeout(() => setSpoken(`${verdict}. ${why}`), 700)
    return () => clearTimeout(id)
  }, [touched, verdict, why])

  const write = (value) => {
    setTouched(true)
    setText(value.replace(/\n/g, ' '))
  }

  return (
    <div className={`wrap chk__in${touched ? '' : ' is-first'}`}>
      <label className="chk__label" htmlFor="chk-text">Type a text message and see which words give it away</label>
      <div className="chk__field">
        <div className="chk__marks" aria-hidden="true">
          {pieces(text, result.terms).map((p, i) =>
            p.side ? <mark key={i} className={`is-${p.side}`} style={{ '--k': `${Math.round(p.k * 100)}%`, '--i': i }}>{p.text}</mark> : <span key={i}>{p.text}</span>,
          )}
          {'\u200b'}
        </div>
        <textarea id="chk-text" className="chk__text" rows={1} maxLength={LIMIT} value={text} spellCheck={false} autoComplete="off" onChange={(e) => write(e.target.value)} />
      </div>
      <div className="chk__scale" aria-hidden="true">
        <span>Not spam</span>
        <span className="chk__track"><i style={{ '--x': result.score }}></i></span>
        <span>Spam</span>
      </div>
      <div className="chk__foot">
        <p className="chk__result"><b>{verdict}.</b> <span>{why}</span></p>
        <div className="chk__samples" role="group" aria-label="Example messages">
          {samples.map((s) => (
            <button key={s.name} type="button" aria-pressed={text === s.text} onClick={() => write(s.text)}>{s.name}</button>
          ))}
        </div>
      </div>
      <p className="chk__note">
        A small demo of the method SpamShield uses. It learned from {trainedOn} sample texts written for this page and runs in your browser, so nothing you type is sent anywhere.{' '}
        <a href="#spamshield">How SpamShield works</a>
      </p>
      <p className="sr-only" role="status">{spoken}</p>
    </div>
  )
}
