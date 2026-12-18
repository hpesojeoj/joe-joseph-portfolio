import { experience } from '../data/config'

// The helpdesk ticketing app Joe built at Medanta, as its technicians see it: a Flutter phone screen in live HTML.
const tickets = [
  { id: '#1042', what: 'Printer offline', where: 'Ward 4B', st: 'Open', cls: 'is-open' },
  { id: '#1041', what: 'EMR login fails', where: 'OPD desk 2', st: 'In progress', cls: 'is-busy' },
  { id: '#1040', what: 'Scanner not found', where: 'Radiology', st: 'Assigned', cls: '' },
  { id: '#1039', what: 'Monitor flickers', where: 'ICU station', st: 'Resolved', cls: 'is-done' },
]

function TicketApp() {
  return (
    <div className="pv-phone pv-tms">
      <div className="pv-phone__bar"><b>IT Helpdesk</b><span className="pv-tms__role">Technician</span></div>
      <div className="pv-tms__filters"><span className="is-on">Mine</span><span>Open</span><span>All</span></div>
      <ul className="pv-tms__list">
        {tickets.map((t) => (
          <li key={t.id}>
            <span className="pv-tms__id">{t.id}</span>
            <b>{t.what}</b>
            <span className="pv-tms__where">{t.where}</span>
            <span className={`pv-tms__st ${t.cls}`}>{t.st}</span>
          </li>
        ))}
      </ul>
      <div className="pv-tms__new">New ticket</div>
      <div className="pv-phone__tabs"><i></i><i></i><i></i><i></i></div>
    </div>
  )
}

export default function Experience() {
  return (
    <section className="section" id="experience" aria-labelledby="experience-h">
      <div className="wrap grid grid--top">
        <div className="span-5">
          <div className="section-head">
            <h2 id="experience-h">Experience in hospital IT and web work</h2>
          </div>
          <ul className="rows exp-rows">
            {experience.map((e) => (
              <li key={e.role}>
                <div className="exp-rows__head">
                  <span className="rows__name">{e.role}</span>
                  <span className="t-small muted">{e.period}</span>
                </div>
                <p className="exp-rows__org">{e.org}</p>
                <p>{e.line}</p>
              </li>
            ))}
          </ul>
        </div>
        <div
          className="panel exp-panel span-6 start-7"
          role="img"
          aria-label="The IT helpdesk app built at Medanta: a technician's list of tickets, each with its ward and status"
        >
          <div className="stage stage--fade-b">
            <div className="at-rise fit" style={{ '--fit-max': '300px', '--ax': '24px', '--ay': '40px', '--ay-sm': '24px' }}>
              <TicketApp />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
