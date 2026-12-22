import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowUpRight, X, Check, Github, ExternalLink } from 'lucide-react'
import Reveal from './Reveal'
import SectionHead from './SectionHead'
import { container, section, btnPrimary, btnGhost } from '../lib/ui'

// Edit each project below. `image` (e.g. '/projects/p1.jpg'), `demo`, and
// `repo` are optional — their buttons only appear when a value is provided.
const projects = [
  {
    title: 'WEBSITE PROJECT 01',
    category: 'Web Development',
    image: '',
    year: '2025',
    role: 'Full-stack Developer',
    description:
      'A full-stack web application focused on clean architecture and a responsive interface. Built to practice authentication, CRUD operations, and database relationships.',
    stack: ['Laravel', 'MySQL', 'Tailwind CSS', 'JavaScript'],
    highlights: [
      'User authentication with role-based access',
      'CRUD modules with validation and error handling',
      'Responsive dashboard and public-facing pages',
    ],
    demo: '',
    repo: '',
  },
  {
    title: 'WEBSITE PROJECT 02',
    category: 'Web Development',
    image: '',
    year: '2025',
    role: 'Web Developer',
    description:
      'A backend-driven web platform that exposes a RESTful API and consumes it from a modern frontend. Emphasis on API design, data modelling, and clean service structure.',
    stack: ['Spring Boot', 'PostgreSQL', 'React', 'REST API'],
    highlights: [
      'RESTful API with JPA relationships',
      'Input validation and consistent error responses',
      'PostgreSQL schema design and query optimization',
    ],
    demo: '',
    repo: '',
  },
  {
    title: 'POSTER DESIGNS',
    category: 'Graphic Design',
    image: '',
    year: '2024',
    role: 'Graphic Designer',
    description:
      'A collection of poster and visual design work exploring layout, typography, and color. Created for events, practice, and personal projects.',
    stack: ['Figma', 'Photoshop', 'Illustrator'],
    highlights: [
      'Typography-led compositions',
      'Print and social media formats',
      'Consistent visual identity across a series',
    ],
    demo: '',
    repo: '',
  },
  {
    title: 'WEBSITE UI MOCKUPS',
    category: 'UI / UX',
    image: '',
    year: '2025',
    role: 'UI/UX Designer',
    description:
      'Interface concepts and UI mockups for web products, focused on usability, hierarchy, and responsive layouts before moving into development.',
    stack: ['Figma', 'Design System', 'Prototyping'],
    highlights: [
      'Responsive wireframes and high-fidelity mockups',
      'Reusable component library',
      'Interactive prototypes for user flows',
    ],
    demo: '',
    repo: '',
  },
]

const placeholderBg =
  'bg-[radial-gradient(circle_at_75%_25%,var(--thumb-a),transparent_55%),linear-gradient(135deg,var(--thumb-b),var(--thumb-c))]'

const chip =
  'absolute left-4 top-4 rounded-full border border-line-strong bg-chip px-3 py-[5px] font-mono text-[0.78rem] font-medium tracking-[0.05em] backdrop-blur-[10px]'

function ProjectModal({ project, onClose }) {
  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') onClose()
    }
    document.addEventListener('keydown', onKey)
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = prev
    }
  }, [onClose])

  return (
    <motion.div
      className="fixed inset-0 z-[200] grid place-items-center overflow-y-auto bg-[rgba(4,4,8,0.66)] p-5 backdrop-blur-[8px] max-[620px]:p-3"
      onClick={onClose}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.2 }}
    >
      <motion.div
        className="relative max-h-[calc(100vh-40px)] w-[min(880px,100%)] overflow-y-auto rounded-3xl border border-line-strong bg-modal-bg shadow-[0_40px_90px_-40px_rgba(0,0,0,0.9)] max-[620px]:max-h-[calc(100vh-24px)] max-[620px]:rounded-[20px]"
        role="dialog"
        aria-modal="true"
        aria-label={project.title}
        onClick={(e) => e.stopPropagation()}
        initial={{ opacity: 0, y: 24, scale: 0.97 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: 16, scale: 0.98 }}
        transition={{ duration: 0.28, ease: 'easeOut' }}
      >
        <button
          className="absolute right-4 top-4 z-[2] grid h-10 w-10 place-items-center rounded-full border border-line-strong bg-chip text-ink backdrop-blur-[10px] transition duration-200 hover:rotate-90 hover:border-accent hover:text-accent"
          onClick={onClose}
          aria-label="Close details"
        >
          <X size={20} />
        </button>

        <div className="relative aspect-[16/8] overflow-hidden max-[620px]:aspect-[16/10]">
          {project.image ? (
            <img src={project.image} alt={project.title} className="absolute inset-0 h-full w-full object-cover" />
          ) : (
            <span className={`absolute inset-0 h-full w-full ${placeholderBg}`} />
          )}
          <span className={chip}>{project.category}</span>
        </div>

        <div className="px-8 pb-8 pt-7 max-[620px]:px-5 max-[620px]:pb-6 max-[620px]:pt-[22px]">
          <div className="mb-[18px] flex flex-wrap items-end justify-between gap-4 max-[620px]:flex-col max-[620px]:items-start">
            <h3 className="font-heading text-[clamp(1.4rem,2.6vw,1.8rem)] font-bold leading-[1.1] tracking-[-0.02em]">{project.title}</h3>
            <div className="flex gap-[22px]">
              <span className="grid gap-0.5 font-body text-[1rem] text-ink">
                <strong className="font-mono text-[0.8rem] font-medium uppercase tracking-[0.1em] text-muted">Role</strong>
                {project.role}
              </span>
              <span className="grid gap-0.5 font-body text-[1rem] text-ink">
                <strong className="font-mono text-[0.8rem] font-medium uppercase tracking-[0.1em] text-muted">Year</strong>
                {project.year}
              </span>
            </div>
          </div>

          <p className="mb-6 text-[1.05rem] leading-[1.8] text-muted">{project.description}</p>

          <h4 className="mb-2.5 font-mono text-[0.78rem] font-medium uppercase tracking-[0.14em] text-muted">Highlights</h4>
          <ul className="mb-6 grid gap-2.5">
            {project.highlights.map((h) => (
              <li key={h} className="flex items-start gap-[11px] text-base leading-[1.5]">
                <span className="mt-px grid h-[22px] w-[22px] shrink-0 place-items-center rounded-[7px] bg-accent text-[#07070b]">
                  <Check size={13} strokeWidth={3} aria-hidden="true" />
                </span>
                {h}
              </li>
            ))}
          </ul>

          <h4 className="mb-2.5 font-mono text-[0.78rem] font-medium uppercase tracking-[0.14em] text-muted">Stack</h4>
          <ul className="mb-7 flex flex-wrap gap-2">
            {project.stack.map((tech) => (
              <li key={tech} className="rounded-full border border-line bg-skill-chip px-[13px] py-[7px] font-mono text-[0.8rem] text-ink">
                {tech}
              </li>
            ))}
          </ul>

          <div className="flex flex-wrap gap-3 max-[620px]:*:flex-1">
            {project.demo && (
              <a href={project.demo} target="_blank" rel="noreferrer" className={btnPrimary}>
                <ExternalLink size={15} /> LIVE DEMO
              </a>
            )}
            {project.repo && (
              <a href={project.repo} target="_blank" rel="noreferrer" className={btnGhost}>
                <Github size={15} /> SOURCE
              </a>
            )}
            <a href="#contact" className={btnGhost} onClick={onClose}>
              BUILD SOMETHING SIMILAR
            </a>
          </div>
        </div>
      </motion.div>
    </motion.div>
  )
}

export default function Portfolio() {
  const [selected, setSelected] = useState(null)

  return (
    <section id="portfolio" className={`${section} ${container}`}>
      <SectionHead eyebrow="PORTFOLIO" title="PORTFOLIO" sub="Some projects I've worked on." />

      <div className="grid grid-cols-2 gap-7 max-[760px]:grid-cols-1">
        {projects.map((p, i) => (
          <Reveal key={p.title} delay={(i % 2) * 0.12}>
            <article
              className="group block w-full cursor-pointer overflow-hidden rounded-card border border-line bg-glass p-0 text-left text-inherit shadow-soft backdrop-blur-[18px] transition-[transform,box-shadow,border-color] duration-350 hover:-translate-y-1.5 hover:border-line-strong hover:shadow-[0_34px_70px_-28px_rgba(0,0,0,0.95),0_0_0_1px_rgba(139,147,255,0.15)] focus-visible:outline-2 focus-visible:outline-offset-[3px] focus-visible:outline-accent"
              role="button"
              tabIndex={0}
              onClick={() => setSelected(p)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault()
                  setSelected(p)
                }
              }}
              aria-haspopup="dialog"
            >
              <div className="relative aspect-[16/10] overflow-hidden">
                {p.image ? (
                  <img
                    src={p.image}
                    alt={p.title}
                    loading="lazy"
                    className="absolute inset-0 h-full w-full object-cover transition-transform duration-600 group-hover:scale-[1.08]"
                  />
                ) : (
                  <span className={`absolute inset-0 h-full w-full transition-transform duration-600 group-hover:scale-[1.08] ${placeholderBg}`} />
                )}
                <span className={chip}>{p.category}</span>
              </div>
              <div className="flex items-center justify-between gap-3 px-6 py-5 max-[760px]:p-[18px] max-[400px]:flex-wrap">
                <h3 className="text-[1.05rem] tracking-[0.03em]">{p.title}</h3>
                <span className="inline-flex items-center gap-1.5 whitespace-nowrap border-b border-line-strong font-mono text-[0.8rem] font-medium tracking-[0.05em] text-muted transition-colors duration-300 group-hover:border-accent group-hover:text-accent">
                  VIEW DETAILS <ArrowUpRight size={18} className="transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1" />
                </span>
              </div>
            </article>
          </Reveal>
        ))}
      </div>

      <AnimatePresence>
        {selected && (
          <ProjectModal key={selected.title} project={selected} onClose={() => setSelected(null)} />
        )}
      </AnimatePresence>
    </section>
  )
}
