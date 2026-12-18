import { links, profile } from '../data/config'
import { Arrow } from './kit'

// footer.closing: row 1 the close (close-type), row 2 the footer (footer-columns), one screen.
export default function Closing() {
  return (
    <footer className="footer closing" id="contact" aria-labelledby="close-h">
      <div className="wrap">
        <div className="closing__cta close--type">
          <div className="section-head">
            <h2 id="close-h">Hiring a full stack developer</h2>
            <p className="t-lead">{profile.availability}. Replies come by email.</p>
          </div>
          <a className="btn btn--primary" href="#contact-form">Send a message<Arrow /></a>
        </div>
        <div className="closing__links">
          <div className="grid">
            <div className="span-4 stack-4">
              <a className="nav__logo" href="#top">{profile.name}</a>
              <p className="footer__lede">Full stack and AI/ML developer, {profile.location}</p>
            </div>
            <div className="span-2 start-7 footer__col">
              <h3>Work</h3>
              <ul>
                <li><a href="#skills">Skills</a></li>
                <li><a href="#experience">Experience</a></li>
                <li><a href="#projects">Projects</a></li>
                <li><a href="#spamshield">How SpamShield works</a></li>
              </ul>
            </div>
            <div className="span-2 footer__col">
              <h3>About</h3>
              <ul>
                <li><a href="#about">About me</a></li>
                <li><a href={profile.resume} download={profile.resumeFileName}>Résumé (PDF)</a></li>
              </ul>
            </div>
            <div className="span-2 footer__col footer__col--elsewhere">
              <h3>Elsewhere</h3>
              <ul>
                {links.github && <li><a href={links.github} rel="me noopener" target="_blank">GitHub</a></li>}
                {links.linkedin && <li><a href={links.linkedin} rel="me noopener" target="_blank">LinkedIn</a></li>}
              </ul>
            </div>
          </div>
          <div className="footer__legal">
            <span>&copy; 2026 {profile.name}</span>
            <span className="muted">Product names and logos are trademarks of their owners</span>
          </div>
        </div>
      </div>
    </footer>
  )
}
