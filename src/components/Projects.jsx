import { projects } from '../data/config'

// Each project's own screen, drawn as live HTML at true size on a flat panel (two boxes deep at most).

function SpamVisual() {
  return (
    <div className="ui ui-panel pv pv-spam">
      <div className="pv__head"><span>POST /predict</span><span className="pv__ok">200 · 41 ms</span></div>
      <p className="pv-spam__msg">“Congratulations, you have won a £500 voucher. Claim it within 24 hours.”</p>
      <div className="pv-spam__verdict"><span className="pv-chip pv-chip--on">Spam</span><span>probability 0.97</span></div>
      <p className="pv__label">Terms that weighed most</p>
      <ul className="pv-bars">
        <li><span>won</span><i style={{ '--v': '82%' }}></i><b>0.41</b></li>
        <li><span>claim</span><i style={{ '--v': '66%' }}></i><b>0.33</b></li>
        <li><span>voucher</span><i style={{ '--v': '58%' }}></i><b>0.29</b></li>
        <li><span>hours</span><i style={{ '--v': '30%' }}></i><b>0.15</b></li>
      </ul>
    </div>
  )
}

function MemeVisual() {
  return (
    <div className="ui ui-panel pv pv-meme">
      <div className="pv-meme__img"><span>When the code runs on the first try</span></div>
      <div className="pv-meme__out">
        <p className="pv__label">Emotion</p>
        <ul className="pv-bars">
          <li><span>Joy</span><i className="is-top" style={{ '--v': '72%' }}></i><b>0.72</b></li>
          <li><span>Surprise</span><i style={{ '--v': '19%' }}></i><b>0.19</b></li>
          <li><span>Anger</span><i style={{ '--v': '4%' }}></i><b>0.04</b></li>
        </ul>
        <p className="pv__label">Offensive: no · words SHAP weighted</p>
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
const labels = { spam: 'MERN, Flask, Naive Bayes', meme: 'NLP, LIME, SHAP', insta: 'Flutter, Dart' }
const lines = {
  spam: 'A MERN app sends each message to a Flask service, which scores its TF-IDF features with Naive Bayes.',
  meme: 'Classifies memes by emotion and flags offensive ones. LIME and SHAP show the words behind each call.',
  insta: 'A cross-platform photo-sharing app in Flutter and Dart, modelled on the core screens of Instagram.',
}

export default function Projects() {
  return (
    <section className="section ground-surface" id="projects" aria-labelledby="projects-h">
      <div className="wrap">
        <div className="section-head">
          <h2 id="projects-h">Projects in web apps and machine learning</h2>
          <p>Each card shows the screen the project puts in front of its user.</p>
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
                <p className="t-label muted">{labels[p.art]}</p>
                <h3>{p.title}</h3>
                <p>{lines[p.art]}</p>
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
