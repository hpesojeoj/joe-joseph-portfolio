import { certifications, education } from '../data/config'

// One still diagram (a service page holds one at most, no pulses): the shape most of Joe's apps take.
const stack = {
  layout: 'hub',
  alt: 'A Node.js and Express API in the middle, joined to React and Flutter front ends, MongoDB, PostgreSQL and a Python Flask model service.',
  center: { label: 'Express API', icon: 'express' },
  spokes: [
    { label: 'React', icon: 'react' },
    { label: 'Flutter', icon: 'flutter' },
    { label: 'MongoDB', icon: 'mongodb' },
    { label: 'PostgreSQL', icon: 'postgres' },
    { label: 'Flask', icon: 'flask' },
  ],
  ground: 'none',
  motion: { pulse: 'none' },
}

export default function About() {
  const [degree, school] = education
  return (
    <section className="section" id="about" aria-labelledby="about-h">
      <div className="wrap grid grid--top">
        <div className="span-5 about-text">
          <h2 id="about-h">About me and my studies</h2>
          <p className="t-lead">
            I study for a {degree.degree} at {degree.institution} ({degree.detail}), with a {degree.result}.
          </p>
          <p>
            Most of what I build has one shape: a React or Flutter front end, a Node.js API, MongoDB or PostgreSQL for the
            data, and a Python service when a model is involved.
          </p>
          <ul className="rows about-facts">
            {certifications.map((c) => (
              <li key={c.name}><span>{c.name}</span><span className="muted">{c.note}</span></li>
            ))}
            <li><span>{school.degree}, {school.institution}</span><span className="muted">{school.result}</span></li>
          </ul>
        </div>
        <div className="frame about-diagram span-6 start-7" role="img" aria-label={stack.alt}>
          <div className="dg" data-diagram="">
            <script type="application/json" dangerouslySetInnerHTML={{ __html: JSON.stringify(stack) }} />
          </div>
        </div>
      </div>
    </section>
  )
}
