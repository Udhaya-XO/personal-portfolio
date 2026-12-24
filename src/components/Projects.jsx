import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { FaGithub, FaExternalLinkAlt } from 'react-icons/fa'
import { SiReact, SiSpringboot, SiMysql, SiGit } from 'react-icons/si'
import { FaJava } from 'react-icons/fa'
import { HiServer, HiDatabase } from 'react-icons/hi'

const tagIcons = {
  'React':                      SiReact,
  'Java':                       FaJava,
  'Spring Boot':                SiSpringboot,
  'REST API':                   HiServer,
  'Git':                        SiGit,
  'SQL':                        SiMysql,
  'Relational Database Design': HiDatabase,
  'Data Analysis':              HiDatabase,
}

const projects = [
  {
    "id": "aws-private-storage",
    "reportNo": "CLOUD / ARCHITECTURE",
    "headline": "AWS PRIVATE STORAGE",
    "subhead": "VPC architecture and design case study",
    "summary": "Learning case study documenting private access from EC2 to S3.",
    "bullets": [
      "VPC design with public and private subnets.",
      "S3 gateway endpoint and IAM access model.",
      "Includes a validation plan; not deployed."
    ],
    "tags": [
      "AWS",
      "VPC",
      "S3",
      "IAM"
    ],
    "github": "https://github.com/Udhaya-XO/aws-private-storage"
  },
  {
    "id": "nodejs-cicd",
    "reportNo": "DEVOPS / CI-CD",
    "headline": "NODE.JS CI/CD PIPELINE",
    "subhead": "Automated testing and container delivery",
    "summary": "A small HTTP service and workflow that gates container builds on automated tests.",
    "bullets": [
      "Node.js HTTP application.",
      "Automated response test.",
      "Docker packaging and GitHub Actions workflow."
    ],
    "tags": [
      "Node.js",
      "Docker",
      "GitHub Actions"
    ],
    "github": "https://github.com/Udhaya-XO/nodejs-cicd-pipeline"
  },
  {
    "id": "edudesk",
    "reportNo": "BUSINESS ANALYSIS",
    "headline": "EDUDESK STUDENT SUPPORT",
    "subhead": "Ticket management and service analytics",
    "summary": "A prototype and analysis case study covering service requests, support workflows and reporting.",
    "bullets": [
      "Ticket lifecycle and ownership.",
      "Proposed acceptance criteria and UAT checklist.",
      "Service KPI and SLA definitions."
    ],
    "tags": [
      "Business Analysis",
      "KPI",
      "React"
    ],
    "github": "https://github.com/Udhaya-XO/edudesk-business-analysis"
  },
  {
    "id": "medical-lab",
    "reportNo": "FULL-STACK / WORKFLOWS",
    "headline": "MEDICAL LAB BOOKING",
    "subhead": "Patient and technician application workflows",
    "summary": "Development project with user workflows and REST API integration.",
    "bullets": [
      "React frontend and booking navigation.",
      "Java and Spring Boot REST API integration.",
      "MySQL and relational data modeling; demo only."
    ],
    "tags": [
      "React",
      "Java",
      "Spring Boot",
      "REST API",
      "SQL"
    ],
    "github": "https://github.com/Udhaya-XO/medical-lab-frontend",
    "demo": "https://github.com/Udhaya-XO/medical-lab-backend"
  }
]

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.2 } }
}

const cardVariants = {
  hidden:  { opacity: 0, y: 35 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: 'easeOut' } }
}

export default function Projects() {
  const ref    = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <section id="projects" className="relative py-24 px-4 bg-[var(--prophet-bg)]">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="mb-12"
        >
          <div className="flex items-center gap-4 mb-3">
            <span className="font-mono text-xs font-bold text-[var(--prophet-ink-faint)]">03 / PROJECT PORTFOLIO</span>
            <div className="h-px flex-1 bg-[var(--prophet-border-muted)]" />
          </div>
          <h2 className="font-gothic font-black text-4xl sm:text-6xl text-[var(--prophet-ink)]">
            SELECTED PROJECTS
          </h2>
          <p className="font-prophet italic text-base text-[var(--prophet-ink-muted)] mt-2">
            "Cloud architecture, DevOps, service analysis and application development."
          </p>
        </motion.div>

        <motion.div
          ref={ref}
          variants={containerVariants}
          initial="hidden"
          animate={inView ? 'visible' : 'hidden'}
          className="grid md:grid-cols-2 gap-8"
        >
          {projects.map((proj) => (
            <motion.article
              key={proj.id}
              variants={cardVariants}
              className="prophet-card-3d flex flex-col justify-between overflow-hidden"
            >
              {/* Report Header Banner */}
              <div>
                <div className="bg-[var(--prophet-bg-alt)] border-b-2 border-[var(--prophet-ink)] px-6 py-3 flex items-center justify-between font-mono text-xs">
                  <span className="font-bold text-[var(--prophet-ink)]">{proj.reportNo}</span>
                  <span className="wax-stamp py-0.5 px-2 text-[0.55rem]">PORTFOLIO PROJECT</span>
                </div>

                <div className="p-6 sm:p-7">
                  {/* Project Headline */}
                  <h3 className="font-gothic font-black text-2xl sm:text-3xl text-[var(--prophet-ink)] leading-tight mb-2">
                    {proj.headline}
                  </h3>
                  <p className="font-prophet italic text-sm text-[var(--prophet-ink-muted)] mb-5 pb-3 border-b border-[var(--prophet-border-muted)]">
                    {proj.subhead}
                  </p>

                  {/* Summary */}
                  <p className="font-prophet text-base text-[var(--prophet-ink)] leading-relaxed mb-5">
                    {proj.summary}
                  </p>

                  {/* Bullets */}
                  <div className="space-y-2.5 mb-6">
                    {proj.bullets.map((b, i) => (
                      <div key={i} className="flex items-start gap-2.5 text-sm font-prophet text-[var(--prophet-ink-muted)]">
                        <span className="text-[var(--prophet-ink)] font-mono font-bold mt-0.5">⚡</span>
                        <span>{b}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Tags & Action Buttons */}
              <div className="p-6 sm:p-7 pt-0">
                {/* Tech Tags */}
                <div className="flex flex-wrap gap-2 mb-6 pt-4 border-t border-[var(--prophet-border-muted)]">
                  {proj.tags.map((t) => {
                    const Icon = tagIcons[t]
                    return (
                      <span key={t} className="moving-skill-badge text-xs py-1 px-2.5">
                        {Icon && <Icon className="text-xs" />}
                        {t}
                      </span>
                    )
                  })}
                </div>

                {/* Buttons */}
                <div className="flex gap-3">
                  <motion.a
                    whileHover={{ scale: 1.03 }}
                    whileTap={{ scale: 0.98 }}
                    href={proj.github}
                    id={`${proj.id}-github`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-prophet-outline flex-1 justify-center py-2.5 text-xs"
                  >
                    <FaGithub /> GITHUB
                  </motion.a>
                  {proj.demo && <motion.a
                    whileHover={{ scale: 1.03 }}
                    whileTap={{ scale: 0.98 }}
                    href={proj.demo}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-prophet-primary flex-1 justify-center py-2.5 text-xs"
                  >
                    <FaExternalLinkAlt className="text-xs" /> BACKEND
                  </motion.a>}
                </div>
              </div>
            </motion.article>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
