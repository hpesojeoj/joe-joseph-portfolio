import { about, education } from '../data/config'

// One still diagram (a service page holds one at most, no pulses): the shape most of Joe's apps take.
const stack = {
  layout: 'hub',
  alt: 'An Express API on Node.js in the middle, joined to a React front end, MongoDB, and a Python Flask model service.',
  center: { label: 'Express API', icon: 'express' },
  spokes: [
    { label: 'React', icon: 'react' },
    { label: 'Node.js', icon: 'nodejs' },
    { label: 'MongoDB', icon: 'mongodb' },
    { label: 'Flask', icon: 'flask' },
    { label: 'Python', icon: 'python' },
  ],
  ground: 'none',
  motion: { pulse: 'none' },
}

export default function About() {
  const degree = education[0]
  return (
    <section className="section" id="about" aria-labelledby="about-h">
      <div className="wrap grid grid--top">
        <div className="span-5 about-text">
          <h2 id="about-h">About me</h2>
          <p className="t-lead">
            I studied for a {degree.degree}
            {degree.institution ? ` at ${degree.institution}` : ''}
            {degree.year ? ` (${degree.year})` : ''}. My studies pulled me toward backend development and machine learning.
          </p>
          <p>
            Most of what I build has one shape: a React front end, an Express API on Node.js, MongoDB for the data, and a
            Python service when a model is involved.
          </p>
          <p>I learn by building, and I want a team where I can keep doing that on products people rely on.</p>
          <p className="about-interests"><span className="t-label">Interests</span>{about.interests.join(', ')}</p>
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
