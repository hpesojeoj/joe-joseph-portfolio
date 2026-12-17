// Writes a one-page placeholder PDF to public/resume.pdf.
// Replace public/resume.pdf with your real resume (keep the file name).
import { writeFileSync } from 'node:fs'

const lines = [
  ['F2', 26, 'Joe Joseph'],
  ['F1', 13, 'Full Stack Developer'],
  ['F1', 11, ''],
  ['F2', 13, 'Education'],
  ['F1', 11, 'BTech in Computer Science and Engineering'],
  ['F1', 11, ''],
  ['F2', 13, 'Technical skills'],
  ['F1', 11, 'MERN Stack: MongoDB, Express.js, React.js, Node.js'],
  ['F1', 11, 'Python, JavaScript, HTML5, CSS3, Git and GitHub'],
  ['F1', 11, ''],
  ['F2', 13, 'Projects'],
  ['F1', 11, 'SpamShield: AI-powered spam detection system'],
  ['F1', 11, 'Explainable emotion and offensive meme classification'],
  ['F1', 11, 'Instagram clone (Flutter, Dart)'],
  ['F1', 11, ''],
  ['F1', 10, 'Placeholder resume. Replace public/resume.pdf with your full resume.'],
]
const esc = (s) => s.replace(/[\\()]/g, (c) => '\\' + c)
let y = 770
let stream = 'BT\n'
for (const [f, size, text] of lines) {
  stream += `/${f} ${size} Tf 1 0 0 1 72 ${y} Tm (${esc(text)}) Tj\n`
  y -= size + 12
}
stream += 'ET\n0.31 0.48 1 RG 2 w 72 740 m 540 740 l S\n'

const objs = [
  '<< /Type /Catalog /Pages 2 0 R >>',
  '<< /Type /Pages /Kids [3 0 R] /Count 1 >>',
  '<< /Type /Page /Parent 2 0 R /MediaBox [0 0 612 792] /Resources << /Font << /F1 4 0 R /F2 5 0 R >> >> /Contents 6 0 R >>',
  '<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>',
  '<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold >>',
  `<< /Length ${Buffer.byteLength(stream)} >>\nstream\n${stream}endstream`,
  '<< /Title (Joe Joseph Resume) /Author (Joe Joseph) >>',
]
let pdf = '%PDF-1.4\n'
const offsets = []
objs.forEach((o, i) => {
  offsets.push(Buffer.byteLength(pdf))
  pdf += `${i + 1} 0 obj\n${o}\nendobj\n`
})
const xref = Buffer.byteLength(pdf)
pdf += `xref\n0 ${objs.length + 1}\n0000000000 65535 f \n`
pdf += offsets.map((o) => String(o).padStart(10, '0') + ' 00000 n \n').join('')
pdf += `trailer\n<< /Size ${objs.length + 1} /Root 1 0 R /Info 7 0 R >>\nstartxref\n${xref}\n%%EOF\n`
writeFileSync(new URL('../public/resume.pdf', import.meta.url), pdf)
console.log('wrote public/resume.pdf', Buffer.byteLength(pdf), 'bytes')
