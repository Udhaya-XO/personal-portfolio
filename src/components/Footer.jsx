import { motion } from 'framer-motion'
import { FaGithub, FaLinkedin } from 'react-icons/fa'
import { SiReact } from 'react-icons/si'
import { HiMail } from 'react-icons/hi'

const socialLinks = [
  { icon: FaGithub,   href: 'https://github.com/Udhaya-XO',                      label: 'GitHub' },
  { icon: FaLinkedin, href: 'https://www.linkedin.com/in/udhaya-prasath-n-a94006454/',                    label: 'LinkedIn' },
]

export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="relative py-12 px-4 border-t-2 border-[var(--prophet-ink)] bg-[var(--prophet-bg)]">
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-6">
          {/* Left Brand */}
          <div className="flex items-center gap-3">
            <div className="border-2 border-[var(--prophet-ink)] px-2 py-0.5 font-gothic font-black text-xl bg-[var(--prophet-bg-alt)]">
              UP
            </div>
            <div>
              <p className="font-gothic font-black text-sm text-[var(--prophet-ink)]">UDHAYA PRASATH N</p>
              <p className="font-mono text-[0.65rem] text-[var(--prophet-ink-muted)]">© {year} UDHAYA PRASATH N</p>
            </div>
          </div>

          {/* Center */}
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="font-mono text-xs text-[var(--prophet-ink-muted)] flex items-center gap-2"
          >
            Crafted with React & Tailwind CSS
          </motion.p>

          {/* Right Social Icons */}
          <div className="flex gap-2">
            {socialLinks.map(({ icon: Icon, href, label }) => (
              <a
                key={label}
                href={href}
                id={`footer-social-${label.toLowerCase()}`}
                target={href.startsWith('http') ? '_blank' : undefined}
                rel="noopener noreferrer"
                className="social-icon w-8 h-8"
                aria-label={label}
              >
                <Icon className="text-xs" />
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  )
}
