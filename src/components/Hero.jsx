import { motion } from 'framer-motion'
import { HiArrowDown } from 'react-icons/hi'
import { FaGithub, FaLinkedin } from 'react-icons/fa'

const socialLinks = [
  { icon: FaGithub,  href: 'https://github.com/Udhaya-XO',                      label: 'GitHub' },
  { icon: FaLinkedin,href: 'https://www.linkedin.com/in/udhaya-prasath-n-a94006454/',                    label: 'LinkedIn' },
]

const marqueeRow1 = [
  'REACT JS', '✦', 'SPRING BOOT', '✦', 'REST API', '✦', 'RELATIONAL SQL', '✦',
  'JAVASCRIPT ES6+', '✦', 'JAVA BACKEND', '✦', 'GIT & GITHUB', '✦', 'CLOUD & DEVOPS', '✦',
  'REACT JS', '✦', 'SPRING BOOT', '✦', 'REST API', '✦', 'RELATIONAL SQL', '✦',
]

const marqueeRow2 = [
  'CLOUD & BUSINESS ANALYSIS', '⚡', 'FRONTEND ARCHITECTURE', '⚡', 'DATABASE DESIGN', '⚡',
  'OPEN TO WORK', '⚡', 'BENGALURU / COIMBATORE', '⚡', 'SPRING BOOT REST API', '⚡',
  'CLOUD & BUSINESS ANALYSIS', '⚡', 'FRONTEND ARCHITECTURE', '⚡', 'DATABASE DESIGN', '⚡',
]

export default function Hero({ onSelectPage }) {
  const handleViewProjectsClick = (e) => {
    e.preventDefault()
    if (onSelectPage) {
      onSelectPage(3) // Page index 3 is Projects
    }
  }

  return (
    <section
      id="hero"
      className="relative flex flex-col overflow-hidden pt-4 sm:pt-6 pb-0"
    >
      {/* ── Daily Prophet Issue Banner Strip ── */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="flex items-center justify-between py-2 mb-6 border-t-2 border-b-2 border-[var(--prophet-ink)] font-mono text-[0.65rem] sm:text-xs text-[var(--prophet-ink-muted)]">
          <span className="font-bold text-[var(--prophet-ink)]">CAREER PORTFOLIO</span>
          <span className="hidden sm:inline uppercase tracking-widest font-semibold">CLOUD, DEVOPS & BUSINESS ANALYSIS</span>
          <span>GRADUATE 2026</span>
        </div>
      </div>

      {/* ── Main Gazette Content ── */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full flex-1">
        <div className="grid lg:grid-cols-12 gap-8 border-b-2 border-[var(--prophet-ink)] pb-8 sm:pb-10">
          
          {/* Left Column — Giant Headline & Summary */}
          <div className="lg:col-span-7 pr-0 lg:pr-8 border-r-0 lg:border-r-2 border-[var(--prophet-ink)]">
            <motion.div
              initial={{ opacity: 0, y: 25 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
            >
              {/* Daily Prophet Kicker Tag */}
              <div className="inline-flex items-center gap-2 wax-stamp mb-4">
                <span>COMPUTER SCIENCE & DESIGN</span>
              </div>

              {/* Main Newspaper Headline */}
              <h1
                className="font-gothic font-black leading-[0.9] tracking-tight text-[var(--prophet-ink)] mb-4"
                style={{ fontSize: 'clamp(2.5rem, 7.5vw, 6.5rem)' }}
              >
                UDHAYA<br />
                <span className="font-serif italic font-black">PRASATH</span> N
              </h1>

              {/* Gazette Sub-headline */}
              <div className="py-3 my-4 border-t border-b border-[var(--prophet-border-muted)]">
                <p className="font-serif italic text-base sm:text-2xl text-[var(--prophet-ink)] leading-snug">
                  "Building reliable infrastructure and improving business workflows."
                </p>
              </div>

              {/* Drop-cap Editorial Paragraph */}
              <p className="prophet-drop-cap font-prophet text-base sm:text-lg text-[var(--prophet-ink-muted)] leading-relaxed mb-6">
                2026 engineering graduate with AWS training and academic project experience in web development, SQL reporting and service workflows. Exploring entry-level cloud, DevOps and business analysis opportunities.
              </p>
            </motion.div>

            {/* Action Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="flex flex-col sm:flex-row gap-3 sm:gap-4 mt-6"
            >
              <motion.button
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.98 }}
                onClick={handleViewProjectsClick}
                id="hero-view-projects"
                className="btn-prophet-primary justify-center text-center py-3 px-6"
              >
                VIEW PROJECTS
              </motion.button>
              <motion.a
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.98 }}
                href="https://github.com/Udhaya-XO"
                target="_blank"
                rel="noopener noreferrer"
                id="hero-github"
                className="btn-prophet-outline justify-center text-center py-3 px-6"
              >
                <FaGithub className="text-base" />
                VIEW GITHUB
              </motion.a>
            </motion.div>
          </div>

          {/* Right Column — Clean Harry Potter Living Video Portrait Frame */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.35 }}
            className="lg:col-span-5 pl-0 lg:pl-4 flex flex-col justify-between"
          >
            {/* Clean Harry Potter Video Frame */}
            <motion.div
              whileHover={{ y: -4, scale: 1.02 }}
              transition={{ duration: 0.3 }}
              className="hp-video-frame mb-6 group cursor-pointer"
            >
              
              <div className="relative overflow-hidden bg-black aspect-[4/3] flex items-center justify-center">
                <div role="img" aria-label="Udhaya Prasath initials" className="text-7xl font-black text-white tracking-widest">UP</div>
              </div>
            </motion.div>

            {/* Developer Details Box */}
            <motion.div
              whileHover={{ y: -3 }}
              className="prophet-card-3d p-4 font-mono text-xs space-y-2.5"
            >
              <div className="flex items-center justify-between border-b border-[var(--prophet-border-muted)] pb-2">
                <span className="font-bold text-[var(--prophet-ink-muted)]">TITLE</span>
                <span className="font-bold text-[var(--prophet-ink)] text-right">Cloud / DevOps & BA</span>
              </div>
              <div className="flex items-center justify-between border-b border-[var(--prophet-border-muted)] pb-2">
                <span className="font-bold text-[var(--prophet-ink-muted)]">LOCATION</span>
                <span className="font-bold text-[var(--prophet-ink)] text-right">Open to Bengaluru / Coimbatore</span>
              </div>
              <div className="flex items-center justify-between border-b border-[var(--prophet-border-muted)] pb-2">
                <span className="font-bold text-[var(--prophet-ink-muted)]">STATUS</span>
                <span className="wax-stamp py-0 px-2 text-[0.55rem]">OPEN TO ENTRY-LEVEL ROLES</span>
              </div>
              <div className="pt-1 flex items-center justify-between">
                <span className="font-bold text-[var(--prophet-ink-muted)]">CONNECT</span>
                <div className="flex gap-2">
                  {socialLinks.map(({ icon: Icon, href, label }) => (
                    <a
                      key={label}
                      href={href}
                      target={href.startsWith('http') ? '_blank' : undefined}
                      rel="noopener noreferrer"
                      className="social-icon w-7 h-7"
                      aria-label={label}
                    >
                      <Icon className="text-xs" />
                    </a>
                  ))}
                </div>
              </div>
            </motion.div>

          </motion.div>
        </div>
      </div>

      {/* ── Bi-Directional Moving Skills Ticker Streams ── */}
      <div className="w-full mt-6 sm:mt-8">
        <div className="skills-marquee-container">
          <div className="skills-marquee-track-left">
            {marqueeRow1.map((item, i) => (
              <span key={i} className="moving-skill-badge">
                {item}
              </span>
            ))}
          </div>
        </div>
        <div className="skills-marquee-container" style={{ borderTop: 'none' }}>
          <div className="skills-marquee-track-right">
            {marqueeRow2.map((item, i) => (
              <span key={i} className="moving-skill-badge" style={{ backgroundColor: 'var(--prophet-bg-alt)' }}>
                {item}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
