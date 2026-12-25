import { projects } from '../data/config'
import { check, tokens } from '../lib/spam'
import { example } from '../data/messages'

// the SpamShield card shows the demo model's own reading of the example message
const result = check(example)
const said = new Map(tokens(example).map((t) => [t.term, t.raw]))
const top = [...result.terms].sort((a, b) => b.push - a.push).slice(0, 4)

// Each project's own screen, drawn as live HTML at true size on a flat panel (two boxes deep at most).

function SpamVisual() {
  return (
    <div className="ui ui-panel pv pv-spam">
      <div className="pv__head"><span>SMS check</span><span>SpamShield</span></div>
      <p className="pv-spam__msg">“{example}”</p>
      <div className="pv-spam__verdict"><span className="pv-chip pv-chip--on">Spam</span><span>probability {result.score.toFixed(2)}</span></div>
      <p className="pv__label">Terms that weighed most</p>
      <ul className="pv-bars">
        {top.map((t) => (
          <li key={t.term}><span>{said.get(t.term)}</span><i style={{ '--v': `${(t.push / top[0].push) * 82}%` }}></i><b>{t.push.toFixed(2)}</b></li>
        ))}
      </ul>
    </div>
  )
}

function MemeVisual() {
  return (
    <div className="ui ui-panel pv pv-meme">
      <div className="pv-meme__img"><span>When the code runs on the first try</span></div>
      <div className="pv-meme__out">
        <p className="pv__label">MuRIL text + ViT image, five heads</p>
        <ul className="pv-bars">
          <li><span>Humour</span><i className="is-top" style={{ '--v': '81%' }}></i><b>0.81</b></li>
          <li><span>Sarcasm</span><i style={{ '--v': '46%' }}></i><b>0.46</b></li>
          <li><span>Motivation</span><i style={{ '--v': '12%' }}></i><b>0.12</b></li>
          <li><span>Offensive</span><i style={{ '--v': '4%' }}></i><b>0.04</b></li>
        </ul>
        <p className="pv__label">Words SHAP weighted</p>
        <p className="pv-meme__words"><mark>first</mark> <mark>try</mark> <mark className="is-low">runs</mark></p>
      </div>
    </div>
  )
}

function InstaVisual() {
  return (
    <div className="pv-phone">
      <div className="pv-phone__bar"><b>Photos</b><span aria-hidden="true">♡</span></div>
      <div className="pv-phone__stories"><i></i><i></i><i></i><i></i><i></i></div>
      <div className="pv-phone__post">
        <div className="pv-phone__who"><i></i><b>joe.dev</b><span>2h</span></div>
        <div className="pv-phone__pic"></div>
        <div className="pv-phone__acts"><span>♥ 128 likes</span><span>12 comments</span></div>
      </div>
      <div className="pv-phone__tabs"><i></i><i></i><i></i><i></i></div>
    </div>
  )
}

const visuals = { spam: SpamVisual, meme: MemeVisual, insta: InstaVisual }
const ids = { spam: 'p-spamshield', meme: 'p-memes', insta: 'p-instagram' }

export default function Projects() {
  return (
    <section className="section ground-surface" id="projects" aria-labelledby="projects-h">
      <div className="wrap">
        <div className="section-head">
          <h2 id="projects-h">Projects in web apps and machine learning</h2>
          <p>The screens are drawings of each project, with example data.</p>
        </div>
        <div className="grid">
          {projects.map((p) => {
            const Visual = visuals[p.art]
            const Tag = p.github || p.demo ? 'a' : 'article'
            const link = p.github || p.demo
            return (
              <Tag
                key={p.title}
                id={ids[p.art]}
                className={`card card--row card--open span-4${link ? '' : ' m-nolift'}`}
                {...(link ? { href: link } : {})}
              >
                <p className="t-label muted">{p.label}</p>
                <h3>{p.title}</h3>
                <p>{p.line}</p>
                <div className="panel">
                  <div className="stage stage--fade-b">
                    <div className="at-rise fit" style={{ '--fit-max': p.art === 'insta' ? '232px' : '340px', '--ax': '24px', '--ay': '32px', '--ay-sm': '24px' }}>
                      {Visual ? <Visual /> : null}
                    </div>
                  </div>
                </div>
              </Tag>
            )
          })}
        </div>
      </div>
    </section>
  )
}
