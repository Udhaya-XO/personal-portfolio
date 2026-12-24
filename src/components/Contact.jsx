import { FaGithub, FaLinkedin } from 'react-icons/fa'

const contactLinks = [
  { label: 'GitHub', description: 'Browse project repositories and technical documentation', icon: FaGithub, href: 'https://github.com/Udhaya-XO' },
  { label: 'LinkedIn', description: 'Connect professionally and discuss opportunities', icon: FaLinkedin, href: 'https://www.linkedin.com/in/udhaya-prasath-n-a94006454/' },
]

export default function Contact() {
  return <section id="contact" className="relative py-12 px-4 bg-[var(--prophet-bg-alt)]">
    <div className="max-w-4xl mx-auto">
      <h2 className="font-gothic font-black text-4xl sm:text-5xl text-[var(--prophet-ink)] mb-4">LET'S CONNECT</h2>
      <p className="font-prophet text-lg text-[var(--prophet-ink-muted)] mb-8">Open to entry-level cloud, DevOps, business analysis and business operations opportunities in Bengaluru and Coimbatore.</p>
      <div className="grid sm:grid-cols-2 gap-5">
        {contactLinks.map(({label,description,icon:Icon,href}) => <a key={label} href={href} target="_blank" rel="noopener noreferrer" className="prophet-card p-6 flex flex-col gap-3">
          <Icon className="text-3xl" /><strong>{label}</strong><span className="text-sm">{description}</span>
        </a>)}
      </div>
    </div>
  </section>
}
