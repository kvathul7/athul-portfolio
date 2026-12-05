import Nav from './components/Nav'
import Hero from './components/Hero'
import Intro from './components/Intro'
import WorkIncludes from './components/WorkIncludes'
import CaseStudies from './components/CaseStudies'
import Experience from './components/Experience'
import Toolkit from './components/Toolkit'
import AiVideo from './components/AiVideo'
import Contact from './components/Contact'
import Footer from './components/Footer'

export default function App() {
  return (
    <>
      <Nav />
      <main id="main">
        <Hero />
        <Intro />
        <WorkIncludes />
        <CaseStudies />
        <Experience />
        <Toolkit />
        <AiVideo />
        <Contact />
      </main>
      <Footer />
    </>
  )
}
