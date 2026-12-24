import { useState, useRef } from 'react'
import { motion, AnimatePresence, useInView } from 'framer-motion'
import {
  SiReact, SiJavascript, SiHtml5,
  SiSpringboot, SiGit, SiGithub,
  SiIntellijidea, SiFigma, SiMysql
} from 'react-icons/si'
import { FaJava } from 'react-icons/fa'
import { HiGlobeAlt, HiServer, HiDatabase, HiCog, HiTranslate, HiSparkles } from 'react-icons/hi'

const skillCategories = [
  {
    id: 'cloud', title: 'Cloud & DevOps', label: 'CLOUD', icon: HiServer,
    skills: [
      { name: 'AWS EC2 / S3 / VPC', icon: HiServer, level: 'Training' },
      { name: 'IAM & CloudWatch', icon: HiCog, level: 'Training' },
      { name: 'Linux / Docker', icon: HiCog, level: 'Learning' },
      { name: 'GitHub Actions / Terraform', icon: SiGithub, level: 'Learning' },
    ]
  },
  {
    id: 'analysis', title: 'Business Analysis', label: 'ANALYSIS', icon: HiDatabase,
    skills: [
      { name: 'SQL & Excel', icon: HiDatabase, level: 'Project practice' },
      { name: 'Process workflows', icon: HiCog, level: 'Project practice' },
      { name: 'KPI reporting', icon: HiDatabase, level: 'Project practice' },
    ]
  },
  {
    id: 'all',
    title: 'ALL SKILLS',
    label: 'PAGE 00',
  },
  {
    id: 'frontend',
    title: 'Frontend',
    label: 'PAGE 01',
    icon: HiGlobeAlt,
    skills: [
      { name: 'React',           icon: SiReact,      level: 'Project practice' },
      { name: 'JavaScript ES6+', icon: SiJavascript, level: 'Project practice' },
      { name: 'HTML5',           icon: SiHtml5,      level: 'Fundamentals' },
      { name: 'CSS3',            icon: HiGlobeAlt,   level: 'Fundamentals' },
      { name: 'Responsive UI',   icon: HiGlobeAlt,   level: 'Project practice' },
    ]
  },
  {
    id: 'backend',
    title: 'Backend & APIs',
    label: 'PAGE 02',
    icon: HiServer,
    skills: [
      { name: 'Java',                 icon: FaJava,       level: 'Fundamentals' },
      { name: 'Spring Boot',          icon: SiSpringboot, level: 'Hands-on' },
      { name: 'REST API Design',      icon: HiServer,     level: 'Fundamentals' },
      { name: 'REST API Integration', icon: HiServer,     level: 'Project practice' },
    ]
  },
  {
    id: 'database',
    title: 'Databases',
    label: 'PAGE 03',
    icon: HiDatabase,
    skills: [
      { name: 'SQL',                icon: SiMysql,    level: 'Project practice' },
      { name: 'Relational Design',  icon: HiDatabase, level: 'Fundamentals' },
      { name: 'Data-Driven Apps',   icon: HiDatabase, level: 'Fundamentals' },
    ]
  },
  {
    id: 'tools',
    title: 'Tools & Workflow',
    label: 'PAGE 04',
    icon: HiCog,
    skills: [
      { name: 'Git',           icon: SiGit,          level: 'Fundamentals' },
      { name: 'GitHub',        icon: SiGithub,       level: 'Fundamentals' },
      { name: 'VS Code',       icon: HiCog,          level: 'Tools' },
      { name: 'IntelliJ IDEA', icon: SiIntellijidea, level: 'Tools' },
      { name: 'Figma',         icon: SiFigma,        level: 'Basic' },
    ]
  },
  {
    id: 'languages',
    title: 'Languages',
    label: 'PAGE 05',
    icon: HiTranslate,
    skills: [
      { name: 'English', icon: HiTranslate, level: 'Fluent' },
      { name: 'Tamil',   icon: HiTranslate, level: 'Fluent' },
      { name: 'Hindi',   icon: HiTranslate, level: 'Basic' },
    ]
  },
]

const movingStreamFrontend = [
  { name: 'React', icon: SiReact },
  { name: 'JavaScript ES6+', icon: SiJavascript },
  { name: 'HTML5', icon: SiHtml5 },
  { name: 'CSS3', icon: HiGlobeAlt },
  { name: 'Responsive UI', icon: HiGlobeAlt },
  { name: 'React Hooks', icon: SiReact },
  { name: 'DOM Manipulation', icon: SiJavascript },
  { name: 'React', icon: SiReact },
  { name: 'JavaScript ES6+', icon: SiJavascript },
  { name: 'HTML5', icon: SiHtml5 },
]

const movingStreamBackend = [
  { name: 'Java', icon: FaJava },
  { name: 'Spring Boot', icon: SiSpringboot },
  { name: 'REST API Design', icon: HiServer },
  { name: 'REST Endpoints', icon: HiServer },
  { name: 'SQL Schemas', icon: SiMysql },
  { name: 'Relational Databases', icon: HiDatabase },
  { name: 'Data Validation', icon: HiDatabase },
  { name: 'Java', icon: FaJava },
  { name: 'Spring Boot', icon: SiSpringboot },
]

const movingStreamTools = [
  { name: 'Git Workflow', icon: SiGit },
  { name: 'GitHub Repos', icon: SiGithub },
  { name: 'VS Code', icon: HiCog },
  { name: 'IntelliJ IDEA', icon: SiIntellijidea },
  { name: 'Figma Specs', icon: SiFigma },
  { name: 'English (Fluent)', icon: HiTranslate },
  { name: 'Tamil (Fluent)', icon: HiTranslate },
  { name: 'Git Workflow', icon: SiGit },
]

// 📰 Clean Newspaper Tab Unfold Variants (Zero Clipping)
const tabVariants = {
  initial: {
    opacity: 0,
    scale: 0.97,
    y: 15,
  },
  animate: {
    opacity: 1,
    scale: 1,
    y: 0,
    transition: {
      duration: 0.4,
      ease: [0.25, 1, 0.5, 1],
    },
  },
  exit: {
    opacity: 0,
    scale: 0.97,
    y: -15,
    transition: {
      duration: 0.2,
      ease: 'easeIn',
    },
  },
}

export default function Skills() {
  const [activeTab, setActiveTab] = useState('all')
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })

  const handleTabSelect = (tabId) => {
    if (tabId === activeTab) return
    setActiveTab(tabId)
  }

  const filteredCategories = activeTab === 'all'
    ? skillCategories.filter(c => c.id !== 'all')
    : skillCategories.filter(c => c.id === activeTab)

  return (
    <section id="skills" className="relative py-12 px-4 bg-[var(--prophet-bg-alt)]">
      <div className="max-w-6xl mx-auto">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="mb-8 text-center max-w-3xl mx-auto"
        >
          <div className="inline-flex items-center gap-2 wax-stamp mb-3">
            <HiSparkles className="text-sm text-amber-500" />
            <span>TECHNICAL FOCUS</span>
          </div>
          <h2 className="font-gothic font-black text-4xl sm:text-6xl text-[var(--prophet-ink)] mb-3">
            TECHNICAL SKILLS
          </h2>
          <p className="font-prophet italic text-base sm:text-lg text-[var(--prophet-ink-muted)]">
            "Select any category tab below to reveal technical skills."
          </p>
        </motion.div>

        {/* ── 3 MULTI-STREAM MOVING SKILLS CAROUSELS ── */}
        <div className="prophet-card p-4 sm:p-6 mb-12 space-y-3">
          <div className="flex items-center justify-between border-b border-[var(--prophet-border-muted)] pb-2 px-2 font-mono text-xs font-bold text-[var(--prophet-ink-muted)]">
            <span>TECHNOLOGY OVERVIEW</span>
            <span>HOVER STREAM TO PAUSE</span>
          </div>

          {/* Track 1 — Moving Left */}
          <div className="skills-marquee-container">
            <div className="skills-marquee-track-left">
              {[...movingStreamFrontend, ...movingStreamFrontend].map((s, idx) => {
                const Icon = s.icon
                return (
                  <span key={idx} className="moving-skill-badge">
                    <Icon className="text-sm" />
                    {s.name}
                  </span>
                )
              })}
            </div>
          </div>

          {/* Track 2 — Moving Right */}
          <div className="skills-marquee-container" style={{ borderTop: 'none' }}>
            <div className="skills-marquee-track-right">
              {[...movingStreamBackend, ...movingStreamBackend].map((s, idx) => {
                const Icon = s.icon
                return (
                  <span key={idx} className="moving-skill-badge" style={{ backgroundColor: 'var(--prophet-bg-alt)' }}>
                    <Icon className="text-sm" />
                    {s.name}
                  </span>
                )
              })}
            </div>
          </div>

          {/* Track 3 — Moving Left Fast */}
          <div className="skills-marquee-container" style={{ borderTop: 'none' }}>
            <div className="skills-marquee-track-left" style={{ animationDuration: '20s' }}>
              {[...movingStreamTools, ...movingStreamTools].map((s, idx) => {
                const Icon = s.icon
                return (
                  <span key={idx} className="moving-skill-badge">
                    <Icon className="text-sm" />
                    {s.name}
                  </span>
                )
              })}
            </div>
          </div>
        </div>

        {/* Category Filter Tabs */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-10">
          {skillCategories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => handleTabSelect(cat.id)}
              className={`font-mono text-xs font-bold uppercase px-4 py-2.5 border-2 transition-all duration-200 cursor-pointer flex items-center gap-2 ${
                activeTab === cat.id
                  ? 'border-[var(--prophet-ink)] bg-[var(--prophet-ink)] text-[var(--prophet-bg)] shadow-[4px_4px_0px_var(--magic-gold)] scale-105'
                  : 'border-[var(--prophet-ink)] bg-[var(--prophet-bg)] text-[var(--prophet-ink)] hover:bg-[var(--prophet-bg-alt)]'
              }`}
            >
              <span>{cat.title}</span>
              <span className="text-[0.6rem] opacity-75 font-normal">({cat.label})</span>
            </button>
          ))}
        </div>

        {/* 📰 Clean Tab Transition Container (Zero Clipping) */}
        <div className="relative min-h-[380px]" ref={ref}>
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              variants={tabVariants}
              initial="initial"
              animate="animate"
              exit="exit"
              className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6"
            >
              {filteredCategories.map((cat) => (
                <div
                  key={cat.title}
                  className="prophet-card-3d p-6 flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between border-b-2 border-[var(--prophet-ink)] pb-3 mb-5">
                      <span className="font-mono font-bold text-xs text-[var(--prophet-ink-faint)]">{cat.label}</span>
                      <h3 className="font-gothic font-black text-xl text-[var(--prophet-ink)]">{cat.title}</h3>
                    </div>

                    <div className="space-y-2.5">
                      {cat.skills.map(({ name, icon: Icon, level }) => (
                        <div
                          key={name}
                          className="flex items-center justify-between p-2.5 border border-[var(--prophet-border-muted)] bg-[var(--prophet-bg-alt)] hover:border-[var(--prophet-ink)] transition-all duration-200"
                        >
                          <div className="flex items-center gap-2.5 font-mono text-xs font-semibold text-[var(--prophet-ink)]">
                            <Icon className="text-base text-[var(--prophet-ink)]" />
                            <span>{name}</span>
                          </div>
                          <span className="wax-stamp py-0.5 px-2 text-[0.55rem] font-bold">
                            {level}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="mt-5 pt-3 border-t border-[var(--prophet-border-muted)] font-mono text-[0.65rem] text-right text-[var(--prophet-ink-muted)]">
                    Learning and project practice
                  </div>
                </div>
              ))}
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  )
}
