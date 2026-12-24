import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import Skills from './components/Skills'
import Projects from './components/Projects'
import Education from './components/Education'
import Contact from './components/Contact'
import Footer from './components/Footer'

const pages = [
  { id: 'hero',         title: 'COVER PAGE',  component: Hero },
  { id: 'about',        title: 'PAGE 1: ABOUT', component: About },
  { id: 'skills',       title: 'PAGE 2: SKILLS', component: Skills },
  { id: 'projects',     title: 'PAGE 3: PROJECTS', component: Projects },
  { id: 'education',    title: 'PAGE 4: EDUCATION', component: Education },
  { id: 'contact',      title: 'PAGE 5: DISPATCH & FOOTER', component: () => <> <Contact /> <Footer /> </> },
]

// 📰 Clean Newspaper Page Transition Variants
const cleanPageVariants = {
  initial: (direction) => ({
    opacity: 0,
    y: direction > 0 ? 30 : -30,
    scale: 0.97,
  }),
  animate: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      duration: 0.45,
      ease: [0.25, 1, 0.5, 1],
    },
  },
  exit: (direction) => ({
    opacity: 0,
    y: direction > 0 ? -30 : 30,
    scale: 0.97,
    transition: {
      duration: 0.25,
      ease: 'easeIn',
    },
  }),
}

function App() {
  const [darkMode, setDarkMode] = useState(() => {
    const stored = localStorage.getItem('darkMode')
    if (stored !== null) return JSON.parse(stored)
    return window.matchMedia('(prefers-color-scheme: dark)').matches
  })

  const [activePageIndex, setActivePageIndex] = useState(0)
  const [direction, setDirection] = useState(1)

  useEffect(() => {
    localStorage.setItem('darkMode', JSON.stringify(darkMode))
    if (darkMode) {
      document.documentElement.classList.add('dark')
    } else {
      document.documentElement.classList.remove('dark')
    }
  }, [darkMode])

  const goToPage = (newIndex) => {
    if (newIndex < 0 || newIndex >= pages.length || newIndex === activePageIndex) return
    setDirection(newIndex > activePageIndex ? 1 : -1)
    setActivePageIndex(newIndex)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const ActiveComponent = pages[activePageIndex].component

  return (
    <div className="min-h-screen transition-colors duration-500 relative flex flex-col justify-between overflow-x-hidden">
      
      {/* Header Navbar */}
      <Navbar
        darkMode={darkMode}
        setDarkMode={setDarkMode}
        activePageIndex={activePageIndex}
        onSelectPage={goToPage}
      />

      {/* Main Newspaper Reader Container */}
      <main className="flex-1 pt-24 pb-12">
        {/* 📰 Clean Newspaper Transition Container */}
        <div className="min-h-[550px] relative">
          <AnimatePresence mode="wait" custom={direction}>
            <motion.div
              key={activePageIndex}
              custom={direction}
              variants={cleanPageVariants}
              initial="initial"
              animate="animate"
              exit="exit"
              className="w-full"
            >
              <ActiveComponent onSelectPage={goToPage} />
            </motion.div>
          </AnimatePresence>
        </div>

        {/* 📱 Fully Responsive Bottom Book Page Controls for Mobile & PC */}
        <div className="max-w-4xl mx-auto px-4 mt-8 pt-6 border-t-2 border-[var(--prophet-ink)]">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            
            {/* Previous Page Button */}
            <button
              onClick={() => goToPage(activePageIndex - 1)}
              disabled={activePageIndex === 0}
              className={`btn-prophet-outline w-full sm:w-auto justify-center py-2.5 px-5 text-xs text-center ${
                activePageIndex === 0 ? 'opacity-30 cursor-not-allowed' : ''
              }`}
            >
              ◄ PREVIOUS PAGE
            </button>

            {/* Page Counter Indicator */}
            <span className="font-mono text-xs font-bold tracking-widest text-[var(--prophet-ink)] bg-[var(--prophet-bg-alt)] border border-[var(--prophet-border-muted)] px-3 py-1.5 shadow-sm">
              PAGE {activePageIndex + 1} OF {pages.length}
            </span>

            {/* Next Page Button */}
            <button
              onClick={() => goToPage(activePageIndex + 1)}
              disabled={activePageIndex === pages.length - 1}
              className={`btn-prophet-primary w-full sm:w-auto justify-center py-2.5 px-5 text-xs text-center ${
                activePageIndex === pages.length - 1 ? 'opacity-30 cursor-not-allowed' : ''
              }`}
            >
              NEXT PAGE ►
            </button>
          </div>
        </div>
      </main>
    </div>
  )
}

export default App
