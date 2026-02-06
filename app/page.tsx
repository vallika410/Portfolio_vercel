import Navigation from "@/components/Navigation"
import HeroHybrid from "@/components/HeroHybrid"
import About from "@/components/About"
import Stats from "@/components/Stats"
import Experience from "@/components/Experience"
import Skills from "@/components/Skills"
import Projects from "@/components/Projects"
import Education from "@/components/Education"
import Certifications from "@/components/Certifications"
import Contact from "@/components/Contact"
import Footer from "@/components/Footer"
import BackToTop from "@/components/BackToTop"
import SmoothScroll from "@/components/SmoothScroll"
import ScrollProgress from "@/components/ScrollProgress"
import { ErrorBoundary } from "@/components/ErrorBoundary"

export default function Home() {
  return (
    <ErrorBoundary>
      <SmoothScroll />
      <ScrollProgress />
      <Navigation />
      <main className="min-h-screen">
        <HeroHybrid />
        <About />
        <Stats />
        <Experience />
        <Skills />
        <Projects />
        <Education />
        <Certifications />
        <Contact />
      </main>
      <Footer />
      <BackToTop />
    </ErrorBoundary>
  )
}
