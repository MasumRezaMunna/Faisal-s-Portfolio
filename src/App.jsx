import { MotionConfig } from 'framer-motion';
import About from './components/About';
import AmbientBackground from './components/AmbientBackground';
import Contact from './components/Contact';
import Education from './components/Education';
import Footer from './components/Footer';
import Hero from './components/Hero';
import LearningJourney from './components/LearningJourney';
import Navbar from './components/Navbar';
import Projects from './components/Projects';
import Skills from './components/Skills';
import { ThemeProvider } from './context/ThemeContext';

export default function App() {
  return (
    <ThemeProvider>
      <MotionConfig reducedMotion="user">
        <div className="relative min-h-screen flex flex-col">
          <a
            href="#main-content"
            className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:rounded-xl focus:bg-zinc-950 focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white dark:focus:bg-white dark:focus:text-zinc-950"
          >
            Skip to main content
          </a>

          <AmbientBackground />
          <Navbar />

          <main id="main-content" className="flex-1">
            <Hero />
            <About />
            <Skills />
            <Education />
            <LearningJourney />
            <Projects />
            <Contact />
          </main>

          <Footer />
        </div>
      </MotionConfig>
    </ThemeProvider>
  );
}
