import { profile } from '../data/config'

// The name and the pitch, then a working spam checker across the page (Checker.jsx, mounted by main.jsx).
export default function Hero() {
  return (
    <section className="hero hero--check" data-enter aria-labelledby="hero-h">
      <div className="wrap">
        <div className="hero-text hero__intro">
          <h1 id="hero-h">Joe Joseph, full stack developer</h1>
          <div className="hero__pitch">
            <p className="hero__lead">
              I build web and mobile apps end to end, and the Python models behind them. B.Tech student in Computer
              Science, former IT intern at Medanta Hospital. {profile.availability}.
            </p>
            <div className="btn-row">
              <a className="btn btn--primary" href="#contact-form">Send a message</a>
              <a className="btn btn--secondary" href={profile.resume} download={profile.resumeFileName}>Download my résumé</a>
            </div>
          </div>
        </div>
      </div>
      <div className="chk" id="checker"></div>
    </section>
  )
}
