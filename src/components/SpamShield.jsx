import { check, tokens, trainedOn } from '../lib/spam'
import { example } from '../data/messages'

// pinned-chapters (taste-skill moment): the section holds for a screen while its three steps open one at a
// time and the frame at the right changes to each step's screen. moment.js moves the figures; nothing here
// re-renders, so React never has to reconcile what it moved.

// The figures are the demo model's own, worked out from the example message.
const message = example
const result = check(message)
const words = new Map(tokens(message).map((t) => [t.term, t.raw]))
const rows = [...result.terms].sort((a, b) => b.weight - a.weight).slice(0, 5)
  .map((t) => [t.term === '(number)' ? 'any number' : t.term === '(money)' ? 'money sign' : words.get(t.term), String(t.tf), t.idf.toFixed(2), t.weight.toFixed(2)])
const spamScore = result.score

function StepApp() {
  return (
    <div className="ui ui-panel pv pv-app">
      <div className="pv__head"><span>Check a message</span><span>React</span></div>
      <p className="pv__label">Message</p>
      <p className="pv-app__field">{message}</p>
      <div className="pv-app__row"><span className="pv-app__btn">Check message</span><span className="pv__mono">POST /api/messages</span></div>
      <p className="pv__mono pv-app__log">Express saved it to MongoDB and called the model service</p>
    </div>
  )
}

function StepFeatures() {
  return (
    <div className="ui ui-panel pv pv-table">
      <div className="pv__head"><span>TF-IDF weights</span><span>Demo model, {trainedOn} texts</span></div>
      <table>
        <thead><tr><th>Term</th><th>TF</th><th>IDF</th><th>Weight</th></tr></thead>
        <tbody>
          {rows.map((r, i) => (
            <tr key={r[0]} className={i === 0 ? 'is-on' : undefined}>{r.map((c, j) => <td key={j}>{c}</td>)}</tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

function StepVerdict() {
  return (
    <div className="ui ui-panel pv pv-verdict">
      <div className="pv__head"><span>Multinomial Naive Bayes</span><span>Demo model, {trainedOn} texts</span></div>
      <ul className="pv-bars pv-bars--big">
        <li><span>Spam</span><i className="is-top" style={{ '--v': `${spamScore * 100}%` }}></i><b>{spamScore.toFixed(2)}</b></li>
        <li><span>Not spam</span><i style={{ '--v': `${(1 - spamScore) * 100}%` }}></i><b>{(1 - spamScore).toFixed(2)}</b></li>
      </ul>
      <div className="pv-verdict__out"><span className="pv-chip pv-chip--on">Spam</span><span>Moved to the Spam folder in the app</span></div>
    </div>
  )
}

const steps = [
  {
    title: 'SpamShield’s React app takes the message',
    text: 'The React web app or the React Native app sends the text to Node.js, which stores it in MongoDB and asks the Flask service.',
    Visual: StepApp,
    alt: 'The SpamShield check screen with the message and its Check message button',
  },
  {
    title: 'Flask turns the words into TF-IDF features',
    text: 'Each word is weighted by how often it appears here and how rare it is across the training messages.',
    Visual: StepFeatures,
    alt: 'A table of the message terms with their TF, IDF and weight',
  },
  {
    title: 'Naive Bayes returns spam or not spam',
    text: 'The Multinomial Naive Bayes model gives a probability, and the app files the message by it.',
    Visual: StepVerdict,
    alt: `The model output: spam ${spamScore.toFixed(2)}, not spam ${(1 - spamScore).toFixed(2)}, and the message moved to Spam`,
  },
]

export default function SpamShield() {
  return (
    <section className="section" id="spamshield" style={{ '--h': 2 }} data-moment="pinned-chapters" aria-labelledby="spamshield-h">
      <div className="wrap mo-pc__grid">
        <div className="mo-pc__text">
          <h2 id="spamshield-h">How SpamShield checks a message</h2>
          <ol className="mo-pc__steps">
            {steps.map(({ title, text, Visual, alt }) => (
              <li className="mo-pc__step" key={title}>
                <h3>{title}</h3>
                <p>{text}</p>
                <figure className="mo-pc__visual mo-pc__visual--lit" role="img" aria-label={alt}>
                  <Visual />
                </figure>
              </li>
            ))}
          </ol>
        </div>
        <div className="mo-pc__visuals frame"></div>
      </div>
    </section>
  )
}
