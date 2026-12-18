import { profile } from '../data/config'
import { Arrow } from './kit'

// SpamShield's SMS inbox as its users see it: each text with the model's verdict.
const inbox = [
  { who: 'AX-PRIZES', av: 'AX', tone: 2, sub: 'You won ₹5,000 cashback', st: 'Spam 0.97', cls: 'is-you', age: '1m' },
  { who: 'Amma', av: 'AM', tone: 1, sub: 'Call me when your class ends', st: 'Inbox 0.03', cls: 'is-done', age: '4m' },
  { who: 'VK-PARCEL', av: 'VK', tone: 3, sub: 'Your parcel is held, pay ₹25 here', st: 'Spam 0.94', cls: '', age: '9m' },
  { who: 'Placement cell', av: 'PC', tone: 4, sub: 'Interview slots for Thursday', st: 'Inbox 0.06', cls: 'is-done', age: '15m' },
  { who: 'BZ-KYCUPD', av: 'BZ', tone: 5, sub: 'Update your KYC today', st: 'Spam 0.91', cls: '', age: '22m' },
  { who: 'Library', av: 'LB', tone: 1, sub: 'Your book is due back on Friday', st: 'Inbox 0.05', cls: 'is-done', age: '31m' },
  { who: 'Project team', av: 'PT', tone: 3, sub: 'Demo moved to 3 pm tomorrow', st: 'Inbox 0.04', cls: 'is-done', age: '40m' },
  { who: 'JD-CRYPTO', av: 'JD', tone: 2, sub: 'Double your coins by tonight', st: 'Spam 0.99', cls: '', age: '52m' },
  { who: 'Bus pass', av: 'BP', tone: 4, sub: 'Your monthly pass renews on the 1st', st: 'Inbox 0.06', cls: 'is-done', age: '1h' },
]

export default function Hero() {
  return (
    <section className="hero hero--split" data-enter aria-labelledby="hero-h">
      <div className="wrap">
        <div className="hero-text grid hero__grid">
          <div className="hero__text span-5">
            <p className="hero__kicker"><span className="dot" aria-hidden="true"></span>{profile.availability}</p>
            <h1 id="hero-h">Joe Joseph, full stack developer</h1>
            <p className="hero__lead">
              I build web and mobile apps end to end, from React and Flutter screens to Node.js APIs and Python models.
              B.Tech student in Computer Science, CGPA 8.22, and a former IT intern at Medanta Hospital.
            </p>
            <div className="btn-row">
              <a className="btn btn--primary" href="#contact-form">Send a message<Arrow /></a>
              <a className="btn btn--secondary" href={profile.resume} download={profile.resumeFileName}>Download my résumé</a>
            </div>
          </div>
          <div className="hero__media span-6 start-7 hero-app" role="img" aria-label="The SpamShield SMS inbox: each text message marked spam or inbox with the model's score">
            <div className="stage stage--fade-b">
              <div className="at-corner fit to-edge" style={{ '--fit-max': '600px', '--ax': '40px', '--ay': '48px', '--ay-sm': '24px' }}>
                <div className="ui ui-panel ui-win" data-ui="window" aria-hidden="true">
                  <div className="ui-win__bar">
                    <span className="ui-dots" aria-hidden="true"><i></i><i></i><i></i></span>
                    <span className="ui-win__crumb">
                      <svg className="ui-brand" aria-hidden="true" viewBox="0 0 16 16" fill="currentColor"><path d="M8 1.2 2.5 3.3v4.2c0 3.3 2.3 6.1 5.5 7.3 3.2-1.2 5.5-4 5.5-7.3V3.3z" /></svg>
                      SpamShield <i>/</i> <b>SMS inbox</b>
                    </span>
                    <span className="ui-spacer"></span>
                    <span className="ui-win__search" aria-hidden="true"><svg className="ui-icon" viewBox="0 0 16 16"><circle cx="7" cy="7" r="4.5" /><path d="m10.5 10.5 3 3" /></svg><span className="ui-win__ph">Search</span><span className="ui-kbd">/</span></span>
                  </div>
                  <div className="ui-win__body">
                    <nav className="ui-win__side" aria-hidden="true">
                      <span className="ui-win__nav is-on"><svg className="ui-icon" viewBox="0 0 16 16"><path d="M2.5 9h3l1 1.5h3l1-1.5h3" /><path d="M2.5 9 4 3.5h8L13.5 9v3.5h-11z" /></svg>Inbox<em>18</em></span>
                      <span className="ui-win__nav"><svg className="ui-icon" viewBox="0 0 16 16"><path d="M8 1.5 3 3.5v4c0 3 2 5.4 5 6.5 3-1.1 5-3.5 5-6.5v-4z" /></svg>Spam<em>7</em></span>
                      <span className="ui-win__nav"><svg className="ui-icon" viewBox="0 0 16 16"><path d="m3.5 8.4 2.8 2.8 6.2-6.4" /></svg>Checked</span>
                      <span className="ui-win__label">Views</span>
                      <span className="ui-win__nav"><span className="ui-win__hash">#</span>Reported</span>
                      <span className="ui-win__nav"><span className="ui-win__hash">#</span>Model log</span>
                    </nav>
                    <div className="ui-win__main">
                      <div className="ui-win__cols" aria-hidden="true"><span>Sender</span><span>Message</span><span>Verdict</span><span>Age</span></div>
                      <ul className="ui-win__rows">
                        {inbox.map((m) => (
                          <li className="ui-win__row" key={m.sub}>
                            <span className="ui-avatar" data-tone={m.tone}>{m.av}</span>
                            <span className="ui-win__who">{m.who}</span>
                            <span className="ui-win__sub">{m.sub}</span>
                            <span className={`ui-win__st ${m.cls}`}>{m.st}</span>
                            <span className="ui-win__age">{m.age}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="ly-float">
              <div className="ly-float__row"><span>SpamShield</span><span>Flask service</span></div>
              <div className="ly-float__title">Multinomial Naive Bayes on TF-IDF</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
