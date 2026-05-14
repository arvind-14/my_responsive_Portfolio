import { Navbar }          from '@/components/layout/Navbar'
import { Hero }            from '@/components/sections/Hero'
import { About }           from '@/components/sections/About'
import { Experience }      from '@/components/sections/Experience'
import { Projects }        from '@/components/sections/Projects'
import { Skills }          from '@/components/sections/Skills'
import { Stats }           from '@/components/sections/Stats'
import { Contact }         from '@/components/sections/Contact'
import { Footer }          from '@/components/layout/Footer'
import { ParticleCanvas }  from '@/components/canvas/ParticleCanvas'
import { RecruiterBar }    from '@/components/ui/RecruiterBar'
import { CommandPalette }  from '@/components/ui/CommandPalette'

export default function Home() {
  return (
    <main className="relative">
      <ParticleCanvas />
      <Navbar />
      <Hero />
      <About />
      <Experience />
      <Projects />
      <Skills />
      <Stats />
      <Contact />
      <Footer />
      {/* <RecruiterBar /> */}
      <CommandPalette />
    </main>
  )
}
