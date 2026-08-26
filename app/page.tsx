import Navbar from './components/Navbar'
import Hero from './components/Hero'
import WorksGrid, { worksData } from './components/WorksGrid'
import Services from './components/Services'
import About from './components/About'
import Contact from './components/Contact'

export default function Home() {
  return (
    <main>
      <Navbar />
      <Hero />
      <WorksGrid works={worksData} />
      <Services />
      <About />
      <Contact />
    </main>
  )
}
