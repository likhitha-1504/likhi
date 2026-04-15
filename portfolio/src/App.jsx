import { useState, useEffect, useRef } from 'react'

/* ─── Data ─────────────────────────────────────────────── */
const NAV_LINKS = ['About', 'Skills', 'Education', 'Projects', 'Certifications', 'Contact']

const SKILLS = {
  'Programming': ['Python', 'Java', 'C++'],
  'Web': ['HTML5', 'CSS3', 'JavaScript'],
  'Database': ['MySQL', 'MongoDB'],
  'Concepts': ['Data Structures', 'OOP', 'DBMS', 'OS'],
  'Tools': ['VS Code', 'MS Excel', 'Power BI'],
}

const EDUCATION = [
  {
    degree: 'B.E. in Information Science & Technology',
    institution: 'Sambhram Institution Of Technology',
    year: 'Pursuing',
    icon: '🎓',
  },
  {
    degree: 'Pre-University Course (PUC)',
    institution: 'BGS PU College Adichunchanagiri',
    year: '2023',
    icon: '📚',
  },
  {
    degree: 'SSLC (10th)',
    institution: 'Indian High School',
    year: '2021',
    icon: '🏫',
  },
]

const CERTIFICATIONS = [
  { title: 'Introduction to Java', issuer: 'Online Certification', icon: '☕', color: '#f59e0b' },
  { title: 'SQL', issuer: 'Database Certification', icon: '🗄️', color: '#6366f1' },
  { title: 'MongoDB', issuer: 'NoSQL Certification', icon: '🍃', color: '#22c55e' },
  { title: 'Data Visualization & Power BI', issuer: 'Microsoft Power BI', icon: '📊', color: '#a855f7' },
]

/* ─── Reusable Components ───────────────────────────────── */
function useInView(threshold = 0.15) {
  const ref = useRef(null)
  const [inView, setInView] = useState(false)
  useEffect(() => {
    const obs = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) setInView(true)
    }, { threshold })
    if (ref.current) obs.observe(ref.current)
    return () => obs.disconnect()
  }, [threshold])
  return [ref, inView]
}

function SectionWrapper({ id, children, className = '' }) {
  const [ref, inView] = useInView()
  return (
    <section
      id={id}
      ref={ref}
      className={`relative py-24 px-4 sm:px-6 lg:px-8 transition-all duration-700 ${
        inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
      } ${className}`}
    >
      <div className="max-w-6xl mx-auto">{children}</div>
    </section>
  )
}

function SectionHeading({ text, sub }) {
  return (
    <div className="text-center mb-3">
      <h2 className="section-title gradient-text">{text}</h2>
      {sub && <p className="text-slate-400 text-sm mt-1 mb-3">{sub}</p>}
      <div className="section-divider" />
    </div>
  )
}

/* ─── Stars Background ──────────────────────────────────── */
function Stars() {
  const stars = Array.from({ length: 80 }, (_, i) => ({
    id: i,
    x: Math.random() * 100,
    y: Math.random() * 100,
    size: Math.random() * 2 + 0.5,
    delay: Math.random() * 4,
    duration: Math.random() * 3 + 2,
  }))
  return (
    <div className="stars">
      {stars.map(s => (
        <div
          key={s.id}
          style={{
            position: 'absolute',
            left: `${s.x}%`,
            top: `${s.y}%`,
            width: `${s.size}px`,
            height: `${s.size}px`,
            borderRadius: '50%',
            background: 'white',
            animationName: 'pulse-glow',
            animationDuration: `${s.duration}s`,
            animationDelay: `${s.delay}s`,
            animationIterationCount: 'infinite',
            animationTimingFunction: 'ease-in-out',
            opacity: 0.4,
          }}
        />
      ))}
    </div>
  )
}

/* ─── Header / Navbar ───────────────────────────────────── */
function Header() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const handleNav = (section) => {
    document.getElementById(section.toLowerCase())?.scrollIntoView({ behavior: 'smooth' })
    setMenuOpen(false)
  }

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-[#050816]/90 backdrop-blur-lg border-b border-white/5 shadow-2xl'
          : 'bg-transparent'
      }`}
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <div className="flex items-center gap-2 cursor-pointer" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center text-white font-bold text-lg shadow-lg">
              L
            </div>
            <span className="font-bold text-white text-lg" style={{ fontFamily: 'Space Grotesk' }}>
              Likhitha<span className="text-indigo-400">.dev</span>
            </span>
          </div>

          {/* Desktop nav */}
          <nav className="hidden md:flex items-center gap-8">
            {NAV_LINKS.map(link => (
              <button key={link} onClick={() => handleNav(link)} className="nav-link bg-transparent border-none cursor-pointer">
                {link}
              </button>
            ))}
          </nav>

          {/* CTA */}
          <a
            href="mailto:likithah2005@gmail.com"
            className="hidden md:block btn-primary text-sm py-2 px-5"
          >
            Hire Me
          </a>

          {/* Hamburger */}
          <button
            className="md:hidden flex flex-col gap-1.5 p-2 cursor-pointer bg-transparent border-none"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle menu"
          >
            <span className={`block w-6 h-0.5 bg-white transition-all duration-300 ${menuOpen ? 'rotate-45 translate-y-2' : ''}`} />
            <span className={`block w-6 h-0.5 bg-white transition-all duration-300 ${menuOpen ? 'opacity-0' : ''}`} />
            <span className={`block w-6 h-0.5 bg-white transition-all duration-300 ${menuOpen ? '-rotate-45 -translate-y-2' : ''}`} />
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      <div
        className={`md:hidden transition-all duration-300 overflow-hidden ${
          menuOpen ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'
        }`}
        style={{ background: 'rgba(5,8,22,0.97)', backdropFilter: 'blur(20px)' }}
      >
        <div className="px-6 py-4 flex flex-col gap-1 border-t border-white/5">
          {NAV_LINKS.map(link => (
            <button
              key={link}
              onClick={() => handleNav(link)}
              className="text-slate-300 hover:text-white py-3 text-sm font-medium text-left bg-transparent border-none cursor-pointer border-b border-white/5 last:border-0 transition-colors"
            >
              {link}
            </button>
          ))}
          <a href="mailto:likithah2005@gmail.com" className="btn-primary text-center mt-3">Hire Me</a>
        </div>
      </div>
    </header>
  )
}

/* ─── Hero ──────────────────────────────────────────────── */
function Hero() {
  const [typed, setTyped] = useState('')
  const titles = ['IT Graduate', 'Python Developer', 'AI Enthusiast', 'Web Developer']
  const [titleIdx, setTitleIdx] = useState(0)

  useEffect(() => {
    let i = 0
    const current = titles[titleIdx]
    let direction = 1
    let text = ''

    const interval = setInterval(() => {
      if (direction === 1) {
        text = current.slice(0, ++i)
        setTyped(text)
        if (i === current.length) {
          direction = -1
          setTimeout(() => {}, 1500)
        }
      } else {
        text = current.slice(0, --i)
        setTyped(text)
        if (i === 0) {
          direction = 1
          setTitleIdx(prev => (prev + 1) % titles.length)
          clearInterval(interval)
        }
      }
    }, 80)
    return () => clearInterval(interval)
  }, [titleIdx])

  return (
    <section id="hero" className="relative min-h-screen flex items-center justify-center overflow-hidden px-4">
      {/* Background orbs */}
      <div className="orb w-96 h-96 bg-indigo-600 -top-20 -left-20" />
      <div className="orb w-80 h-80 bg-purple-600 bottom-10 right-10" />
      <div className="orb w-64 h-64 bg-pink-600 top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2" />

      <div className="relative z-10 max-w-6xl mx-auto grid lg:grid-cols-2 gap-12 items-center pt-16">
        {/* Text side */}
        <div className="animate-slide-left">
          <div className="inline-flex items-center gap-2 bg-indigo-500/10 border border-indigo-500/20 rounded-full px-4 py-2 mb-6">
            <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
            <span className="text-indigo-300 text-sm font-medium">Available for opportunities</span>
          </div>

          <h1 className="text-5xl sm:text-6xl lg:text-7xl font-black leading-tight mb-4" style={{ fontFamily: 'Space Grotesk' }}>
            Hi, I'm{' '}
            <span className="gradient-text block">Likhitha H</span>
          </h1>

          <div className="flex items-center gap-2 mb-6 h-10">
            <span className="text-xl text-slate-300 font-medium">
              {typed}
            </span>
            <span className="w-0.5 h-7 bg-indigo-400 animate-pulse inline-block" />
          </div>

          <p className="text-slate-400 text-lg leading-relaxed mb-8 max-w-lg">
            Motivated IST graduate passionate about building intelligent systems and crafting
            elegant web experiences. Currently exploring AI, ML, and full-stack development.
          </p>

          <div className="flex flex-wrap gap-4 mb-10">
            <a href="#contact" className="btn-primary">Get in Touch</a>
            <a href="#projects" className="btn-outline">View Projects</a>
          </div>

          {/* Contact chips */}
          <div className="flex flex-wrap gap-3">
            {[
              { icon: '📞', text: '+91 8431859041' },
              { icon: '📧', text: 'likithah2005@gmail.com' },
              { icon: '💼', text: 'LinkedIn' },
            ].map(({ icon, text }) => (
              <span key={text} className="flex items-center gap-2 text-xs text-slate-400 bg-white/5 border border-white/10 rounded-full px-3 py-1.5">
                <span>{icon}</span>{text}
              </span>
            ))}
          </div>
        </div>

        {/* Avatar / visual side */}
        <div className="flex justify-center animate-slide-right">
          <div className="relative">
            {/* Spinning ring */}
            <div className="absolute inset-0 rounded-full border-2 border-dashed border-indigo-500/30 animate-spin-slow" style={{ margin: '-20px' }} />
            {/* Glow ring */}
            <div className="absolute inset-0 rounded-full animate-pulse-glow" style={{ margin: '-8px', borderRadius: '50%' }} />

            {/* Avatar circle */}
            <div className="w-64 h-64 sm:w-80 sm:h-80 rounded-full bg-gradient-to-br from-indigo-600 via-purple-600 to-pink-600 flex items-center justify-center text-9xl shadow-2xl relative z-10 animate-float">
              👩‍💻
            </div>

            {/* Floating badges */}
            {[
              { text: 'Python 🐍', pos: '-top-4 -right-6', delay: '0s' },
              { text: 'AI/ML 🤖', pos: 'top-1/2 -right-16', delay: '0.5s' },
              { text: 'Web Dev 🌐', pos: '-bottom-4 -right-4', delay: '1s' },
              { text: 'SQL 🗄️', pos: 'bottom-1/3 -left-16', delay: '1.5s' },
            ].map(({ text, pos, delay }) => (
              <div
                key={text}
                className={`absolute ${pos} glass-card px-3 py-1.5 text-xs font-medium text-white whitespace-nowrap z-20`}
                style={{ animationDelay: delay }}
              >
                {text}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 animate-bounce-slow">
        <span className="text-slate-500 text-xs">Scroll down</span>
        <div className="w-5 h-9 border-2 border-slate-600 rounded-full flex justify-center pt-1.5">
          <div className="w-1 h-2.5 bg-indigo-400 rounded-full animate-bounce" />
        </div>
      </div>
    </section>
  )
}

/* ─── About ─────────────────────────────────────────────── */
function About() {
  const stats = [
    { num: '3+', label: 'Projects Built' },
    { num: '4+', label: 'Certifications' },
    { num: '5+', label: 'Tech Skills' },
    { num: '2026', label: 'Graduating' },
  ]

  return (
    <SectionWrapper id="about" className="bg-white/[0.01]">
      <SectionHeading text="About Me" sub="A glimpse into who I am" />
      <div className="grid lg:grid-cols-2 gap-12 items-center">
        {/* Left visual */}
        <div className="glass-card p-8 order-2 lg:order-1">
          <div className="text-6xl mb-4">🎯</div>
          <h3 className="text-2xl font-bold text-white mb-3" style={{ fontFamily: 'Space Grotesk' }}>Career Objective</h3>
          <p className="text-slate-400 leading-relaxed text-base">
            Motivated Information Science &amp; Technology graduate seeking an entry-level IT role to apply
            technical skills, learn new technologies, and contribute effectively to organizational success.
          </p>
          <div className="mt-6 grid grid-cols-2 gap-4">
            {stats.map(({ num, label }) => (
              <div key={label} className="text-center p-4 rounded-xl bg-indigo-500/10 border border-indigo-500/20">
                <div className="text-2xl font-black gradient-text">{num}</div>
                <div className="text-xs text-slate-400 mt-1">{label}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Right info */}
        <div className="order-1 lg:order-2 space-y-4">
          {[
            { icon: '📍', label: 'Location', value: 'Bangalore, India' },
            { icon: '🎓', label: 'Degree', value: 'B.E. Information Science & Technology' },
            { icon: '🏛️', label: 'College', value: 'Sambhram Institution Of Technology' },
            { icon: '📧', label: 'Email', value: 'likithah2005@gmail.com' },
            { icon: '📞', label: 'Phone', value: '+91 8431859041' },
            { icon: '🔗', label: 'LinkedIn', value: 'linkedin.com/in/likhitha-h-15ab2717bh' },
          ].map(({ icon, label, value }) => (
            <div key={label} className="flex items-center gap-4 glass-card p-4">
              <span className="text-2xl">{icon}</span>
              <div>
                <div className="text-xs text-indigo-400 font-medium uppercase tracking-wider">{label}</div>
                <div className="text-white text-sm mt-0.5">{value}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </SectionWrapper>
  )
}

/* ─── Skills ────────────────────────────────────────────── */
function Skills() {
  const [ref, inView] = useInView()
  const categoryColors = {
    'Programming': 'from-indigo-500 to-blue-500',
    'Web': 'from-purple-500 to-pink-500',
    'Database': 'from-green-500 to-teal-500',
    'Concepts': 'from-orange-500 to-yellow-500',
    'Tools': 'from-pink-500 to-rose-500',
  }

  return (
    <SectionWrapper id="skills">
      <SectionHeading text="Technical Skills" sub="Technologies I work with" />
      <div ref={ref} className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {Object.entries(SKILLS).map(([cat, items], i) => (
          <div
            key={cat}
            className="glass-card p-6"
            style={{
              opacity: inView ? 1 : 0,
              transform: inView ? 'translateY(0)' : 'translateY(30px)',
              transition: `all 0.5s ease ${i * 0.1}s`,
            }}
          >
            <div className={`inline-flex items-center justify-center w-10 h-10 rounded-xl bg-gradient-to-br ${categoryColors[cat]} mb-4`}>
              <span className="text-white font-bold text-sm">{cat[0]}</span>
            </div>
            <h3 className="text-white font-semibold mb-4">{cat}</h3>
            <div className="flex flex-wrap gap-2">
              {items.map(skill => (
                <span key={skill} className="skill-badge">{skill}</span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </SectionWrapper>
  )
}

/* ─── Education ─────────────────────────────────────────── */
function Education() {
  return (
    <SectionWrapper id="education" className="bg-white/[0.01]">
      <SectionHeading text="Education" sub="My academic journey" />
      <div className="relative max-w-2xl mx-auto">
        {/* Vertical line */}
        <div className="absolute left-6 top-0 bottom-0 w-px bg-gradient-to-b from-indigo-500 via-purple-500 to-transparent" />

        <div className="space-y-8">
          {EDUCATION.map(({ degree, institution, year, icon }, i) => (
            <div key={degree} className="flex gap-6 pl-2">
              <div className="flex flex-col items-center">
                <div className="w-9 h-9 rounded-full bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center text-lg z-10 shadow-lg flex-shrink-0">
                  {icon}
                </div>
              </div>
              <div className="glass-card p-5 flex-1 -mt-1">
                <div className="flex items-start justify-between flex-wrap gap-2">
                  <div>
                    <h3 className="text-white font-semibold text-base mb-1">{degree}</h3>
                    <p className="text-slate-400 text-sm">{institution}</p>
                  </div>
                  <span className="bg-indigo-500/20 text-indigo-300 text-xs font-bold px-3 py-1 rounded-full border border-indigo-500/30 flex-shrink-0">
                    {year}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </SectionWrapper>
  )
}

/* ─── Projects ──────────────────────────────────────────── */
function Projects() {
  const project = {
    title: 'AI-Based EEG Emotion Detection System',
    subtitle: 'Academic Project (In Progress)',
    description:
      'An intelligent system that analyzes brainwave (EEG) signals using machine learning algorithms to detect human emotional states. The system integrates adaptive sound therapy to help users regulate their emotions in real time.',
    tech: ['Python', 'Machine Learning', 'EEG Signal Processing', 'Sound Therapy', 'Data Analysis'],
    highlights: [
      'Developed AI-based EEG emotion detection using Python',
      'Used ML algorithms to analyze brainwave signals',
      'Integrated adaptive sound therapy for emotional regulation',
    ],
    icon: '🧠',
    status: 'In Progress',
  }

  return (
    <SectionWrapper id="projects">
      <SectionHeading text="Projects" sub="What I've built" />
      <div className="max-w-3xl mx-auto">
        <div className="glass-card p-8 relative overflow-hidden">
          {/* Background decoration */}
          <div className="absolute top-0 right-0 w-64 h-64 bg-indigo-600/10 rounded-full -translate-y-1/2 translate-x-1/2 pointer-events-none" />

          <div className="relative z-10">
            <div className="flex items-start justify-between flex-wrap gap-4 mb-6">
              <div className="flex items-center gap-4">
                <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center text-3xl shadow-lg">
                  {project.icon}
                </div>
                <div>
                  <h3 className="text-xl font-bold text-white" style={{ fontFamily: 'Space Grotesk' }}>
                    {project.title}
                  </h3>
                  <p className="text-indigo-400 text-sm">{project.subtitle}</p>
                </div>
              </div>
              <span className="flex items-center gap-1.5 bg-yellow-400/10 text-yellow-400 text-xs font-bold px-3 py-1.5 rounded-full border border-yellow-400/30">
                <span className="w-1.5 h-1.5 rounded-full bg-yellow-400 animate-pulse" />
                {project.status}
              </span>
            </div>

            <p className="text-slate-400 leading-relaxed mb-6">{project.description}</p>

            <div className="mb-6">
              <h4 className="text-white font-semibold text-sm mb-3 uppercase tracking-wider">Key Highlights</h4>
              <ul className="space-y-2">
                {project.highlights.map((h, i) => (
                  <li key={i} className="flex items-start gap-3 text-sm text-slate-300">
                    <span className="w-5 h-5 rounded-full bg-indigo-500/20 border border-indigo-500/40 flex items-center justify-center flex-shrink-0 mt-0.5">
                      <span className="text-indigo-400 text-xs">✓</span>
                    </span>
                    {h}
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h4 className="text-white font-semibold text-sm mb-3 uppercase tracking-wider">Technologies</h4>
              <div className="flex flex-wrap gap-2">
                {project.tech.map(t => (
                  <span key={t} className="skill-badge">{t}</span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </SectionWrapper>
  )
}

/* ─── Certifications ────────────────────────────────────── */
function Certifications() {
  const [ref, inView] = useInView()
  return (
    <SectionWrapper id="certifications" className="bg-white/[0.01]">
      <SectionHeading text="Certifications" sub="Credentials I've earned" />
      <div ref={ref} className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {CERTIFICATIONS.map(({ title, issuer, icon, color }, i) => (
          <div
            key={title}
            className="glass-card p-6 text-center"
            style={{
              opacity: inView ? 1 : 0,
              transform: inView ? 'scale(1)' : 'scale(0.8)',
              transition: `all 0.5s ease ${i * 0.1}s`,
            }}
          >
            <div
              className="w-14 h-14 rounded-2xl flex items-center justify-center text-3xl mx-auto mb-4"
              style={{ background: `${color}20`, border: `1px solid ${color}40` }}
            >
              {icon}
            </div>
            <h3 className="text-white font-semibold text-sm mb-1">{title}</h3>
            <p className="text-slate-500 text-xs">{issuer}</p>
            <div
              className="mt-4 text-xs font-bold px-3 py-1 rounded-full inline-block"
              style={{ background: `${color}15`, color, border: `1px solid ${color}30` }}
            >
              Certified ✓
            </div>
          </div>
        ))}
      </div>
    </SectionWrapper>
  )
}

/* ─── Contact ───────────────────────────────────────────── */
function Contact() {
  const [form, setForm] = useState({ name: '', email: '', message: '' })
  const [sent, setSent] = useState(false)

  const handleSubmit = (e) => {
    e.preventDefault()
    setSent(true)
    setTimeout(() => setSent(false), 3000)
    setForm({ name: '', email: '', message: '' })
  }

  const contacts = [
    { icon: '📧', label: 'Email', value: 'likithah2005@gmail.com', href: 'mailto:likithah2005@gmail.com' },
    { icon: '📞', label: 'Phone', value: '+91 8431859041', href: 'tel:+918431859041' },
    { icon: '💼', label: 'LinkedIn', value: 'likhitha-h-15ab2717bh', href: 'https://www.linkedin.com/in/likhitha-h-15ab2717bh' },
  ]

  return (
    <SectionWrapper id="contact">
      <SectionHeading text="Contact Me" sub="Let's work together" />
      <div className="grid lg:grid-cols-2 gap-10">
        {/* Contact info */}
        <div>
          <p className="text-slate-400 text-base leading-relaxed mb-8">
            I'm currently open to new opportunities and collaborations. Whether you have a project in mind,
            a question, or just want to say hello — my inbox is always open! 🚀
          </p>
          <div className="space-y-4">
            {contacts.map(({ icon, label, value, href }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-4 glass-card p-4 group no-underline"
              >
                <div className="w-11 h-11 rounded-xl bg-indigo-500/15 border border-indigo-500/25 flex items-center justify-center text-xl group-hover:bg-indigo-500/30 transition-all">
                  {icon}
                </div>
                <div>
                  <div className="text-xs text-indigo-400 font-medium uppercase tracking-wider">{label}</div>
                  <div className="text-slate-200 text-sm mt-0.5 group-hover:text-white transition-colors">{value}</div>
                </div>
                <span className="ml-auto text-indigo-400 opacity-0 group-hover:opacity-100 transition-opacity">→</span>
              </a>
            ))}
          </div>
        </div>

        {/* Contact form */}
        <div className="glass-card p-7">
          {sent ? (
            <div className="flex flex-col items-center justify-center h-full text-center py-10">
              <div className="text-5xl mb-4">🎉</div>
              <h3 className="text-xl font-bold text-white mb-2">Message Sent!</h3>
              <p className="text-slate-400">Thank you! I'll get back to you soon.</p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-5">
              <div>
                <label className="text-xs text-slate-400 uppercase tracking-wider mb-1.5 block">Your Name</label>
                <input
                  type="text"
                  value={form.name}
                  onChange={e => setForm({ ...form, name: e.target.value })}
                  placeholder="Jane Doe"
                  required
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white text-sm outline-none focus:border-indigo-500 focus:bg-indigo-500/5 transition-all placeholder-slate-600"
                />
              </div>
              <div>
                <label className="text-xs text-slate-400 uppercase tracking-wider mb-1.5 block">Email Address</label>
                <input
                  type="email"
                  value={form.email}
                  onChange={e => setForm({ ...form, email: e.target.value })}
                  placeholder="jane@example.com"
                  required
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white text-sm outline-none focus:border-indigo-500 focus:bg-indigo-500/5 transition-all placeholder-slate-600"
                />
              </div>
              <div>
                <label className="text-xs text-slate-400 uppercase tracking-wider mb-1.5 block">Message</label>
                <textarea
                  rows={5}
                  value={form.message}
                  onChange={e => setForm({ ...form, message: e.target.value })}
                  placeholder="Tell me about your project or opportunity…"
                  required
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white text-sm outline-none focus:border-indigo-500 focus:bg-indigo-500/5 transition-all placeholder-slate-600 resize-none"
                />
              </div>
              <button type="submit" className="btn-primary w-full text-center">
                Send Message ✉️
              </button>
            </form>
          )}
        </div>
      </div>
    </SectionWrapper>
  )
}

/* ─── Footer ────────────────────────────────────────────── */
function Footer() {
  return (
    <footer className="relative border-t border-white/5 py-10 px-4">
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          {/* Branding */}
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center text-white font-bold">
              L
            </div>
            <div>
              <div className="text-white font-bold" style={{ fontFamily: 'Space Grotesk' }}>Likhitha H</div>
              <div className="text-slate-500 text-xs">IST Graduate & Aspiring Developer</div>
            </div>
          </div>

          {/* Nav links */}
          <div className="flex flex-wrap justify-center gap-6">
            {NAV_LINKS.map(link => (
              <button
                key={link}
                onClick={() => document.getElementById(link.toLowerCase())?.scrollIntoView({ behavior: 'smooth' })}
                className="text-slate-500 hover:text-indigo-400 text-sm transition-colors bg-transparent border-none cursor-pointer"
              >
                {link}
              </button>
            ))}
          </div>

          {/* Social links */}
          <div className="flex items-center gap-3">
            {[
              { icon: '📧', href: 'mailto:likithah2005@gmail.com', label: 'Email' },
              { icon: '💼', href: 'https://www.linkedin.com/in/likhitha-h-15ab2717bh', label: 'LinkedIn' },
              { icon: '📞', href: 'tel:+918431859041', label: 'Phone' },
            ].map(({ icon, href, label }) => (
              <a
                key={label}
                href={href}
                aria-label={label}
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center hover:bg-indigo-500/20 hover:border-indigo-500/40 transition-all text-sm"
              >
                {icon}
              </a>
            ))}
          </div>
        </div>

        <div className="mt-8 pt-6 border-t border-white/5 text-center">
          <p className="text-slate-600 text-xs">
            © 2024 Likhitha H. Crafted with ❤️ using React &amp; Tailwind CSS.
          </p>
        </div>
      </div>
    </footer>
  )
}

/* ─── App ───────────────────────────────────────────────── */
export default function App() {
  return (
    <div className="relative min-h-screen" style={{ background: '#050816' }}>
      <Stars />
      <Header />
      <main>
        <Hero />
        <About />
        <Skills />
        <Education />
        <Projects />
        <Certifications />
        <Contact />
      </main>
      <Footer />
    </div>
  )
}
