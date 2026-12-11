import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowUpRight, X, Check, Github, ExternalLink } from 'lucide-react'
import Reveal from './Reveal'
import SectionHead from './SectionHead'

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
    role: 'Backend Developer',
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
      className="modal-overlay"
      onClick={onClose}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.2 }}
    >
      <motion.div
        className="modal"
        role="dialog"
        aria-modal="true"
        aria-label={project.title}
        onClick={(e) => e.stopPropagation()}
        initial={{ opacity: 0, y: 24, scale: 0.97 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: 16, scale: 0.98 }}
        transition={{ duration: 0.28, ease: 'easeOut' }}
      >
        <button className="modal-close" onClick={onClose} aria-label="Close details">
          <X size={20} />
        </button>

        <div className="modal-media">
          {project.image ? (
            <img src={project.image} alt={project.title} />
          ) : (
            <span className="modal-media-ph" />
          )}
          <span className="chip">{project.category}</span>
        </div>

        <div className="modal-body">
          <div className="modal-heading">
            <h3 className="modal-title">{project.title}</h3>
            <div className="modal-meta">
              <span><strong>Role</strong>{project.role}</span>
              <span><strong>Year</strong>{project.year}</span>
            </div>
          </div>

          <p className="modal-desc">{project.description}</p>

          <h4 className="modal-label">Highlights</h4>
          <ul className="modal-highlights">
            {project.highlights.map((h) => (
              <li key={h}>
                <span className="modal-tick">
                  <Check size={13} strokeWidth={3} aria-hidden="true" />
                </span>
                {h}
              </li>
            ))}
          </ul>

          <h4 className="modal-label">Stack</h4>
          <ul className="modal-stack">
            {project.stack.map((tech) => (
              <li key={tech}>{tech}</li>
            ))}
          </ul>

          <div className="modal-actions">
            {project.demo && (
              <a href={project.demo} target="_blank" rel="noreferrer" className="btn btn-primary">
                <ExternalLink size={15} /> LIVE DEMO
              </a>
            )}
            {project.repo && (
              <a href={project.repo} target="_blank" rel="noreferrer" className="btn btn-ghost">
                <Github size={15} /> SOURCE
              </a>
            )}
            <a href="#contact" className="btn btn-ghost" onClick={onClose}>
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
    <section id="portfolio" className="section container">
      <SectionHead eyebrow="PORTFOLIO" title="PORTFOLIO" sub="Some projects I've worked on." />

      <div className="grid-2">
        {projects.map((p, i) => (
          <Reveal key={p.title} delay={(i % 2) * 0.12}>
            <article
              className="project"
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
              <div className="thumb">
                {p.image ? <img src={p.image} alt={p.title} loading="lazy" /> : <span className="thumb-ph" />}
                <span className="chip">{p.category}</span>
              </div>
              <div className="project-info">
                <h3>{p.title}</h3>
                <span className="view">VIEW DETAILS <ArrowUpRight size={18} /></span>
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
