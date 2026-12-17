import { flushSync } from 'react-dom'
import { createRoot } from 'react-dom/client'
import './page.css'
import App from './App'

// Render synchronously, so the page is in the DOM before the design kit's scripts
// (system.js, motion.js, layout.js, the moment and the diagram) run after this module.
const root = createRoot(document.getElementById('root'))
flushSync(() => root.render(<App />))

// The kit expects header, main and footer as direct children of <body>: lift them out of #root.
const holder = document.getElementById('root')
while (holder.firstChild) holder.before(holder.firstChild)
holder.remove()
