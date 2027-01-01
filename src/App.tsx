import { MotionConfig } from 'framer-motion'
import { Navbar } from './components/Navbar'
import { Hero } from './components/Hero'
import { About } from './components/About'
import { Education } from './components/Education'
import { Skills } from './components/Skills'
import { Experience } from './components/Experience'
import { Projects } from './components/Projects'
import { Certificates } from './components/Certificates'
import { Profiles } from './components/Profiles'
import { HackathonsAndAchievements } from './components/HackathonsAndAchievements'
import { Contact } from './components/Contact'
import { Footer } from './components/Footer'

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[#090909] text-[#F5F5F5]">
        <Navbar />
        <main>
          <Hero />
          <About />
          <Experience />
          <Skills />
          <Projects />
          <Education />
          <Certificates />
          <Profiles />
          <HackathonsAndAchievements />
          <Contact />
        </main>
        <Footer />
      </div>
    </MotionConfig>
  )
}
