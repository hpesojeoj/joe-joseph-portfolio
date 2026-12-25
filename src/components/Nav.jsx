import { profile } from '../data/config'
import { check } from '../lib/spam'
import { example } from '../data/messages'

// nav-mega: one fixed, opaque bar; "Projects" opens a full-width panel (system.js runs it and the phone sheet).
export default function Nav() {
  return (
    <header className="nav">
      <div className="wrap nav__bar">
        <a className="skip-link" href="#top">Skip to content</a>
        <a className="nav__logo" href="#top">{profile.name}</a>
        <nav className="nav__links" aria-label="Main">
          <div className="nav__item"><a className="nav__link" href="#skills">Skills</a></div>
          <div className="nav__item"><a className="nav__link" href="#experience">Experience</a></div>
          <div className="nav__item">
            <a className="nav__link" href="#projects">
              Projects{' '}
              <svg className="chev" viewBox="0 0 12 12" aria-hidden="true"><path d="M3 4.5l3 3 3-3" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" /></svg>
            </a>
            <div className="nav__menu">
              <div className="wrap grid">
                <div className="menu-col span-3">
                  <p className="t-label">Machine learning</p>
                  <a href="#p-spamshield">SpamShield<span>SMS spam detection, Flask and React</span></a>
                  <a href="#p-memes">Meme classifier<span>Malayalam memes, MuRIL and ViT</span></a>
                </div>
                <div className="menu-col span-3">
                  <p className="t-label">Mobile</p>
                  <a href="#p-instagram">Instagram clone<span>Photo sharing in Flutter</span></a>
                </div>
                <a className="menu-card span-3 start-10" href="#spamshield">
                  <div className="panel nav-verdict" aria-hidden="true">
                    <span className="nav-verdict__chip">Spam {check(example).score.toFixed(2)}</span>
                    <span className="nav-verdict__line">“You have won a £500 voucher…”</span>
                  </div>
                  <span className="t-card">How SpamShield works</span>
                  <span className="t-small muted">Three steps, one message</span>
                </a>
              </div>
            </div>
          </div>
          <div className="nav__item"><a className="nav__link" href="#about">About</a></div>
        </nav>
        <div className="nav__actions">
          <a className="btn btn--primary" href="#contact-form">Send a message</a>
        </div>
        <button className="nav__toggle" type="button" aria-expanded="false" aria-label="Menu">
          <svg width="18" height="18" viewBox="0 0 18 18" aria-hidden="true"><path d="M2 5h14M2 13h14" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" /></svg>
        </button>
      </div>
    </header>
  )
}
