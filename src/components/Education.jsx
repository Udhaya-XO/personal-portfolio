import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { HiAcademicCap } from 'react-icons/hi'

const education = [
  {
    id: 'be',
    degree: 'B.E. Computer Science and Design',
    institution: 'Bannari Amman Institute of Technology',
    year: '2022 – 2026',
    score: 'CGPA 7.48 / 10',
    type: 'UNIVERSITY DEGREE',
    active: true,
  },
  {
    id: 'aws',
    degree: 'AWS Training',
    institution: 'Java Home',
    year: '2026',
    score: 'Training completed',
    type: 'PROFESSIONAL LEARNING',
    active: false,
  },
  {
    id: 'java',
    degree: 'Java Basics',
    institution: 'HackerRank',
    year: '2026',
    score: 'Course credential',
    type: 'SKILL DEVELOPMENT',
    active: false,
  },
]

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.16 } }
}

const itemVariants = {
  hidden: { opacity: 0, x: -30 },
  visible: { opacity: 1, x: 0, transition: { duration: 0.55, ease: 'easeOut' } }
}

export default function Education() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <section id="education" className="relative py-24 px-4 bg-[var(--prophet-bg-alt)]">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="mb-12"
        >
          <div className="flex items-center gap-4 mb-3">
            <span className="font-mono text-xs font-bold text-[var(--prophet-ink-faint)]">04 / ACADEMIC RECORDS</span>
            <div className="h-px flex-1 bg-[var(--prophet-border-muted)]" />
          </div>
          <h2 className="font-gothic font-black text-4xl sm:text-6xl text-[var(--prophet-ink)]">
            EDUCATION & TRAINING
          </h2>
          <p className="font-prophet italic text-base text-[var(--prophet-ink-muted)] mt-1">
            "Educational foundation behind my computer science engineering skills."
          </p>
        </motion.div>

        {/* Timeline */}
        <motion.div
          ref={ref}
          variants={containerVariants}
          initial="hidden"
          animate={inView ? 'visible' : 'hidden'}
          className="relative pl-6 sm:pl-10"
        >
          {/* Vertical line */}
          <div className="absolute left-2 sm:left-4 top-4 bottom-4 w-0.5 bg-[var(--prophet-ink)]" />

          {education.map((edu) => (
            <motion.div
              key={edu.id}
              variants={itemVariants}
              className="relative mb-8 last:mb-0"
            >
              {/* Timeline marker */}
              <div className="absolute -left-[1.65rem] sm:-left-[2.15rem] top-6 flex items-center justify-center">
                <div className="w-4 h-4 border-2 border-[var(--prophet-ink)] bg-[var(--prophet-bg)] flex items-center justify-center">
                  {edu.active && <div className="w-2 h-2 bg-[var(--prophet-ink)]" />}
                </div>
              </div>

              <div className="prophet-card p-6">
                <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
                  <div className="flex-1">
                    <div className="flex items-center gap-2.5 mb-2">
                      <HiAcademicCap className="text-xl text-[var(--prophet-ink)]" />
                      <span className="font-mono text-[0.65rem] font-bold text-[var(--prophet-ink-muted)]">{edu.type}</span>
                      {edu.active && (
                        <span className="wax-stamp py-0.5 px-2 text-[0.55rem]">GRADUATED</span>
                      )}
                    </div>
                    <h3 className="font-gothic font-black text-xl text-[var(--prophet-ink)] mb-1">{edu.degree}</h3>
                    <p className="font-prophet text-sm text-[var(--prophet-ink-muted)]">{edu.institution}</p>
                  </div>
                  <div className="flex flex-row sm:flex-col items-center sm:items-end gap-3 sm:gap-1.5">
                    <span className="font-mono text-xs text-[var(--prophet-ink-muted)] border border-[var(--prophet-border-muted)] px-2.5 py-1">
                      {edu.year}
                    </span>
                    <span className="wax-stamp font-mono text-xs">
                      {edu.score}
                    </span>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
