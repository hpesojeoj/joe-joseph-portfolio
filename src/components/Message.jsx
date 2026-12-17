import { formEndpoint, links } from '../data/config'

// The kit's one form recipe (system.js checks it on submit and sends it). With a formEndpoint in
// config.js it posts there and shows the sent line; without one, the visitor's mail app opens with the message.
export default function Message() {
  return (
    <section className="section" id="contact-form" aria-labelledby="message-h">
      <div className="wrap grid grid--top">
        <div className="span-5 message-text">
          <h2 id="message-h">Contact Joe about a role</h2>
          <p className="t-lead">Full-time roles and internships in web development, backend work or machine learning.</p>
          <ul className="rows message-links">
            {links.github && (
              <li>
                <a className="link message-link" href={links.github} rel="me noopener" target="_blank">
                  <span className="ic-tile ic-tile--40"><img className="ic ic-ink" loading="lazy" src="/assets/icons/github.svg" alt="" width="40" height="39" /></span>
                  <span><b>GitHub</b><span className="muted">My repositories</span></span>
                </a>
              </li>
            )}
            {links.linkedin && (
              <li>
                <a className="link message-link" href={links.linkedin} rel="me noopener" target="_blank">
                  <span className="ic-tile ic-tile--40"><img className="ic" loading="lazy" src="/assets/icons/linkedin-icon.svg" alt="" width="40" height="40" /></span>
                  <span><b>LinkedIn</b><span className="muted">My profile</span></span>
                </a>
              </li>
            )}
          </ul>
        </div>
        <div className="span-6 start-7 message-panel">
          <form
            className="form"
            action={`mailto:${links.email}`}
            method="post"
            encType="text/plain"
            data-endpoint={formEndpoint ?? ''}
            data-sent="Your message is on its way. I reply by email."
            noValidate
          >
            <div className="field">
              <label htmlFor="f-name">Your name</label>
              <input id="f-name" name="name" type="text" autoComplete="name" required aria-describedby="f-name-err" />
              <p className="field__error" id="f-name-err" hidden>Write your name, so I know who to answer.</p>
            </div>
            <div className="field">
              <label htmlFor="f-email">Your email</label>
              <input id="f-email" name="email" type="email" autoComplete="email" inputMode="email" required aria-describedby="f-email-err" />
              <p className="field__error" id="f-email-err" hidden>Write an email address with an @, like name@company.com.</p>
            </div>
            <div className="field field--full field--optional">
              <label htmlFor="f-company">Company or team</label>
              <input id="f-company" name="company" type="text" autoComplete="organization" aria-describedby="f-company-err" />
              <p className="field__error" id="f-company-err" hidden>Write the company or team name.</p>
            </div>
            <div className="field field--full">
              <label htmlFor="f-message">Message</label>
              <textarea id="f-message" name="message" rows="4" required aria-describedby="f-message-err"></textarea>
              <p className="field__error" id="f-message-err" hidden>Write a few words about the role.</p>
            </div>
            <div className="btn-row"><button className="btn btn--primary" type="submit">Send a message</button></div>
            <p className="form__status" role="status" data-form-status></p>
            <p className="t-small muted">I reply by email.</p>
          </form>
        </div>
      </div>
    </section>
  )
}
