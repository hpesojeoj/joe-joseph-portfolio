import { skillGroups } from '../data/config'

// each logo's drawn size from icons.mjs, so the page reserves its box before the file loads
const size = { 'html-5': [28, 40], css: [40, 40], javascript: [40, 40], react: [40, 36], nodejs: [35, 40], express: [40, 12], python: [40, 40], mongodb: [19, 40], flask: [31, 40], flutter: [33, 40], dart: [40, 40], 'git-icon': [40, 40], github: [40, 39], 'visual-studio-code': [40, 40], php: [40, 21], postgres: [39, 40], mysql: [40, 39], docker: [40, 29], shopify: [35, 40], wordpress: [40, 40] }
const wide = ['express', 'php']
const inked = ['express', 'github', 'flask', 'wordpress']

// services-list in shape: the six groups as ruled rows on the left, the tools' real logos as a mosaic on the right.
export default function Skills() {
  const tools = skillGroups.flatMap((g) => g.items.filter((t) => t.icon).map((t) => ({ ...t, group: g.title })))
  return (
    <section className="section" id="skills" aria-labelledby="skills-h">
      <div className="wrap grid grid--top">
        <div className="span-5">
          <div className="section-head">
            <h2 id="skills-h">Tools for full stack web development</h2>
          </div>
          <ul className="rows skill-rows">
            {skillGroups.map((g) => (
              <li key={g.title}>
                <span className="rows__name">{g.title}</span>
                <p>{g.items.map((t) => t.name).join(', ')}</p>
              </li>
            ))}
          </ul>
        </div>
        <ul className="ic-grid ic-grid--mosaic skill-mosaic span-6 start-7" role="img" aria-label={`Logos: ${tools.map((t) => t.name).join(', ')}`}>
          {tools.map((t) => (
            <li className="ic-cell" key={t.icon}>
              <span className={`ic-tile ic-tile--40${wide.includes(t.icon) ? ' ic-tile--wide' : ''}`}>
                <img
                  className={`ic${wide.includes(t.icon) ? ' ic-wide' : ''}${inked.includes(t.icon) ? ' ic-ink' : ''}`}
                  loading="lazy"
                  data-icon={t.icon}
                  src={`/assets/icons/${t.icon}.svg`}
                  alt=""
                  width={size[t.icon]?.[0] ?? 40}
                  height={size[t.icon]?.[1] ?? 40}
                />
              </span>
              <span>
                <span className="ic-cell__name">{t.name}</span>
                <span className="ic-cell__meta">{t.group}</span>
              </span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
