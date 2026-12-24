import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { HiCode, HiLightBulb, HiDatabase, HiSparkles } from 'react-icons/hi'

const highlights = [
  { icon: HiCode,       label: 'React & REST APIs',  desc: 'End-to-end full-stack integration' },
  { icon: HiDatabase,   label: 'SQL & Databases',     desc: 'Relational schema design & queries' },
  { icon: HiLightBulb, label: 'Git Workflows',        desc: 'Collaborative development & GitHub' },
]

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.14 } }
}

const itemVariants = {
  hidden:   { opacity: 0, y: 25 },
  visible:  { opacity: 1, y: 0, transition: { duration: 0.55, ease: 'easeOut' } }
}

export default function About() {
  const ref   = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <section id="about" className="relative py-12 px-4 bg-[var(--prophet-bg)]">
      <div className="max-w-6xl mx-auto">
        <motion.div
          ref={ref}
          variants={containerVariants}
          initial="hidden"
          animate={inView ? 'visible' : 'hidden'}
        >
          {/* Section Header */}
          <motion.div variants={itemVariants} className="mb-12">
            <div className="flex items-center gap-4 mb-3">
              <span className="font-mono text-xs font-bold text-[var(--prophet-ink-faint)]">01 / PROFILE</span>
              <div className="h-px flex-1 bg-[var(--prophet-border-muted)]" />
            </div>
            <h2 className="font-gothic font-black text-4xl sm:text-6xl text-[var(--prophet-ink)]">
              ABOUT ME
            </h2>
            <p className="font-prophet italic text-base text-[var(--prophet-ink-muted)] mt-1">
              "2026 engineering graduate interested in full-stack development, cloud, DevOps and business analysis."
            </p>
          </motion.div>

          <div className="grid lg:grid-cols-12 gap-10 items-start">
            
            {/* Left Column — Clean Second Video Frame & Credentials */}
            <motion.div variants={itemVariants} className="lg:col-span-5">
              <motion.div
                whileHover={{ y: -4 }}
                className="prophet-card-3d p-6"
              >
                <div className="flex items-center justify-between border-b-2 border-[var(--prophet-ink)] pb-3 mb-5 font-mono text-xs">
                  <span className="font-bold text-[var(--prophet-ink)]">EDUCATION & SKILLS</span>
                  <span className="wax-stamp py-0.5 px-2 text-[0.55rem]">PROFILE SUMMARY</span>
                </div>

                {/* Clean Second Harry Potter Video Portrait Frame */}
              <motion.div
                  whileHover={{ y: -4, scale: 1.02 }}
                  transition={{ duration: 0.3 }}
                  className="hp-video-frame mb-6 cursor-pointer group"
                >
                  {/* Film Flicker Overlay */}
                  

                  <div className="relative overflow-hidden bg-black aspect-square flex items-center justify-center">
                    <div role="img" aria-label="Udhaya Prasath initials" className="text-7xl font-black text-white tracking-widest">UP</div>
                  </div>
                </motion.div>

                <div className="space-y-3 font-mono text-xs">
                  {[
                    { label: 'NAME',       value: 'Udhaya Prasath N' },
                    { label: 'DEGREE',     value: 'B.E. Computer Science & Design' },
                    { label: 'COLLEGE',    value: 'Bannari Amman Inst. of Tech' },
                    { label: 'FRONTEND',   value: 'React / JavaScript ES6+' },
                    { label: 'BACKEND',    value: 'Java / Spring Boot REST' },
                    { label: 'DATABASE',   value: 'Relational SQL' },
                    { label: 'AVAILABILITY', value: 'Entry-level roles' },
                  ].map(({ label, value }) => (
                    <div key={label} className="flex justify-between items-start gap-2 py-2 border-b border-[var(--prophet-border-muted)] last:border-0">
                      <span className="font-bold text-[var(--prophet-ink-muted)] flex-shrink-0">{label}</span>
                      <span className="font-semibold text-[var(--prophet-ink)] text-right">{value}</span>
                    </div>
                  ))}
                </div>
              </motion.div>
            </motion.div>

            {/* Right Column — Editorial Text & 3D Highlight Cards */}
            <div className="lg:col-span-7 flex flex-col gap-6">
              <motion.div variants={itemVariants} className="prophet-card-3d p-8">
                <div className="flex items-center gap-2 mb-4">
                  <HiSparkles className="text-base text-[var(--prophet-ink)]" />
                  <span className="font-mono text-xs font-bold uppercase text-[var(--prophet-ink-muted)]">Professional Summary</span>
                </div>
                
                <p className="prophet-drop-cap font-prophet text-lg text-[var(--prophet-ink)] leading-relaxed mb-4">
                  I am a 2026 B.E. Computer Science and Design graduate from Bannari Amman Institute of Technology. My AWS training covered cloud networking, EC2, S3 and IAM. Academic projects introduced me to web applications, REST APIs and relational SQL reporting.
                </p>

                <p className="font-prophet text-base text-[var(--prophet-ink-muted)] leading-relaxed">
                  I am building knowledge of Linux, Docker, GitHub Actions and Terraform. I am interested in opportunities combining technology, process improvement and analysis.
                </p>
              </motion.div>

              {/* 3D Highlights */}
              <div className="grid sm:grid-cols-3 gap-4">
                {highlights.map(({ icon: Icon, label, desc }) => (
                  <motion.div
                    key={label}
                    variants={itemVariants}
                    className="prophet-card-3d p-5"
                  >
                    <Icon className="text-2xl text-[var(--prophet-ink)] mb-3" />
                    <p className="font-gothic font-black text-sm text-[var(--prophet-ink)] mb-1">{label}</p>
                    <p className="font-mono text-[0.7rem] text-[var(--prophet-ink-muted)]">{desc}</p>
                  </motion.div>
                ))}
              </div>
            </div>

          </div>
        </motion.div>
      </div>
    </section>
  )
}
