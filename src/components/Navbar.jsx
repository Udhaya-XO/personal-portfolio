import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { HiSun, HiMoon, HiMenu, HiX } from 'react-icons/hi'

const navLinks = [
  { label: 'Home',       pageIdx: 0 },
  { label: 'About',       pageIdx: 1 },
  { label: 'Skills',      pageIdx: 2 },
  { label: 'Projects',    pageIdx: 3 },
  { label: 'Education',   pageIdx: 4 },
  { label: 'Contact',     pageIdx: 5 },
]

export default function Navbar({ darkMode, setDarkMode, activePageIndex, onSelectPage }) {
  const [mobileOpen, setMobileOpen] = useState(false)

  const handleNavClick = (pageIdx) => {
    setMobileOpen(false)
    if (onSelectPage) {
      onSelectPage(pageIdx)
    }
  }

  return (
    <>
      <motion.header
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.5 }}
        className="fixed top-0 left-0 right-0 z-50 bg-[var(--prophet-bg)] border-b-2 border-[var(--prophet-ink)] shadow-md"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Top Gazette Weather, Music & Price Strip */}
          <div className="flex items-center justify-between py-1.5 border-b border-[var(--prophet-border-muted)] text-[0.68rem] font-mono text-[var(--prophet-ink-muted)]">
            <span className="flex items-center gap-1.5">
              <span className="font-bold text-[var(--prophet-ink)]">PROFESSIONAL PORTFOLIO</span>
              <span className="hidden md:inline">• CLOUD & BUSINESS ANALYSIS</span>
            </span>
            
            <div className="flex items-center gap-3">

              <span className="hidden sm:inline">OPEN TO WORK</span>
              
              {/* Dark mode button */}
              <motion.button
                id="dark-mode-toggle"
                whileTap={{ scale: 0.9 }}
                onClick={() => setDarkMode(!darkMode)}
                className="social-icon"
                aria-label="Toggle dark mode"
                style={{ width: '1.6rem', height: '1.6rem' }}
              >
                <AnimatePresence mode="wait">
                  {darkMode
                    ? <motion.span key="sun"  initial={{ rotate: -90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: 90, opacity: 0 }} transition={{ duration: 0.2 }}><HiSun className="text-sm" /></motion.span>
                    : <motion.span key="moon" initial={{ rotate: 90,  opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: -90, opacity: 0 }} transition={{ duration: 0.2 }}><HiMoon className="text-sm" /></motion.span>
                  }
                </AnimatePresence>
              </motion.button>
            </div>
          </div>

          {/* Main Masthead Banner */}
          <div className="flex items-center justify-between py-2.5">
            {/* Newspaper Title Logo */}
            <button
              onClick={() => handleNavClick(0)}
              className="flex items-center gap-2 group text-left"
              aria-label="Back to cover"
            >
              <div className="border-2 border-[var(--prophet-ink)] px-2 py-0.5 font-gothic font-black text-xl leading-none bg-[var(--prophet-bg-alt)] shadow-[2px_2px_0px_var(--prophet-ink)]">
                UP
              </div>
              <div>
                <span className="font-gothic font-black text-lg md:text-xl tracking-wider text-[var(--prophet-ink)] block leading-none">
                  UDHAYA PRASATH
                </span>
                <span className="font-mono text-[0.58rem] tracking-widest text-[var(--prophet-ink-muted)] block uppercase">
                  Cloud • DevOps • Analysis
                </span>
              </div>
            </button>

            {/* Desktop Navigation Pages */}
            <nav className="hidden md:flex items-center gap-6 lg:gap-8">
              {navLinks.map(({ label, pageIdx }) => (
                <button
                  key={label}
                  onClick={() => handleNavClick(pageIdx)}
                  className={`prophet-nav-link ${activePageIndex === pageIdx ? 'active' : ''}`}
                >
                  {label}
                </button>
              ))}
            </nav>

            {/* Mobile Menu Icon */}
            <motion.button
              whileTap={{ scale: 0.9 }}
              className="social-icon md:hidden"
              onClick={() => setMobileOpen(!mobileOpen)}
              aria-label="Toggle menu"
            >
              {mobileOpen ? <HiX className="text-lg" /> : <HiMenu className="text-lg" />}
            </motion.button>
          </div>
        </div>
      </motion.header>

      {/* Mobile Menu Dropdown */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
            className="fixed top-[82px] left-0 right-0 z-40 bg-[var(--prophet-bg)] border-b-2 border-[var(--prophet-ink)] shadow-xl"
          >
            <nav className="max-w-7xl mx-auto px-4 py-4 flex flex-col gap-1">
              {navLinks.map(({ label, pageIdx }) => (
                <button
                  key={label}
                  onClick={() => handleNavClick(pageIdx)}
                  className={`prophet-nav-link text-left py-3 border-b border-[var(--prophet-border-muted)] last:border-0 ${
                    activePageIndex === pageIdx ? 'active' : ''
                  }`}
                >
                  {label}
                </button>
              ))}
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
