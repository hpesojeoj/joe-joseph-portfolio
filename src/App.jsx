import Nav from './components/Nav'
import Hero from './components/Hero'
import Skills from './components/Skills'
import Experience from './components/Experience'
import Projects from './components/Projects'
import SpamShield from './components/SpamShield'
import About from './components/About'
import Message from './components/Message'
import Closing from './components/Closing'

// The page is a stack of screens (taste-skill layout): the hero, then sections of one or two
// screens each, then the close and the footer as one last screen.
export default function App() {
  return (
    <>
      <Nav />
      <main id="top">
        <Hero />
        <Skills />
        <Experience />
        <Projects />
        <SpamShield />
        <About />
        <Message />
      </main>
      <Closing />
    </>
  )
}
