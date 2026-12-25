import { spam, real } from '../data/messages.js'

// A small Multinomial Naive Bayes on TF-IDF, the method SpamShield uses, trained in the browser on the
// sample texts in data/messages.js. Same formulas as scikit-learn: smoothed IDF, L2 norm, additive smoothing.

const ALPHA = 0.2
const TOKEN = /[a-z]+(?:['’][a-z]+)?|[₹£$€]|\d[\d,.]*\d|\d/gi

// words too common to be a clue either way
const COMMON = new Set('a an the this that these it its is am are was be been i i\'m me my we our you your he she they them his her and or but if of to in on at for from with by as so do does did not no have has had will would can could any all about here there just very hi'.split(' '))

// money signs count as one word, and so do numbers: ₹500 and £2,000 say the same thing
const norm = (t) => (/^[₹£$€]$/.test(t) ? '(money)' : /^\d/.test(t) ? '(number)' : t.toLowerCase().replace('’', "'"))

export const tokens = (text) =>
  [...text.matchAll(TOKEN)].map((m) => ({ raw: m[0], at: m.index, term: norm(m[0]) })).filter((t) => !COMMON.has(t.term))

const docs = [...spam.map((t) => [t, 1]), ...real.map((t) => [t, 0])]

export function train(rows) {
  const df = new Map()
  for (const [text] of rows) for (const t of new Set(tokens(text).map((x) => x.term))) df.set(t, (df.get(t) ?? 0) + 1)
  const idf = new Map([...df].map(([t, n]) => [t, Math.log((1 + rows.length) / (1 + n)) + 1]))
  const vector = (text) => {
    const tf = new Map()
    for (const { term } of tokens(text)) if (idf.has(term)) tf.set(term, (tf.get(term) ?? 0) + 1)
    const len = Math.hypot(...[...tf].map(([t, n]) => n * idf.get(t))) || 1
    return [...tf].map(([term, n]) => ({ term, tf: n, idf: idf.get(term), weight: (n * idf.get(term)) / len }))
  }
  const sum = [new Map(), new Map()]
  const total = [0, 0]
  const count = [0, 0]
  for (const [text, y] of rows) {
    count[y] += 1
    for (const { term, weight } of vector(text)) {
      sum[y].set(term, (sum[y].get(term) ?? 0) + weight)
      total[y] += weight
    }
  }
  const logp = (y, t) => Math.log(((sum[y].get(t) ?? 0) + ALPHA) / (total[y] + ALPHA * idf.size))
  const prior = Math.log(count[1] / count[0])

  return function check(text) {
    // push > 0 moves the message towards spam, push < 0 towards a real message
    const terms = vector(text).map((v) => ({ ...v, push: v.weight * (logp(1, v.term) - logp(0, v.term)) }))
    const score = 1 / (1 + Math.exp(-(prior + terms.reduce((a, v) => a + v.push, 0))))
    return { terms, score, known: terms.length }
  }
}

export const trainedOn = docs.length
export const check = train(docs)
export { docs }
