import { useEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowUpRight, X, Check, Github, ExternalLink } from 'lucide-react'
import Reveal from './Reveal'
import SectionHead from './SectionHead'
import BookStore from '../assets/bookStore.png'
import CoffeeShop from '../assets/CoffeeShop.png'
import Pos_Coffee_backend from '../assets/Pos_backend.png'
import Christmas from '../assets/Christmas.png'
import PhoneShop from '../assets/PhoneShop.png'
import BackendphoneShop from '../assets/backend-phone.png'
import { container, section, btnPrimary, btnGhost } from '../lib/ui'

// Edit each project below. `image` (e.g. '/projects/p1.jpg'), `demo`, and
// `repo` are optional — their buttons only appear when a value is provided.
const projects = [
  {
    title: 'Christmas Wonderland',
    category: 'Frontend Development',
    image: Christmas,
    year: '2026',
    role: 'Frontend Developer',
    description:
      'A festive web application built with React and Tailwind CSS v4. It features interactive animations, holiday-themed components, and a cheerful user experience.',
    stack: ['React', 'Tailwind CSS v4', 'Framer Motion'],
    highlights: [
      'Interactive holiday-themed animations',
      'Responsive design for various devices',
      'Engaging user experience with festive elements',
    ],
    demo: 'https://christmas-wonderland.vercel.app/',
    repo: 'https://github.com/mengchantrakboth-wq/Merry-Chrismas',
  },
  {
    title: 'POS Coffee Shop',
    category: 'Backend Development',
    image: Pos_Coffee_backend,
    year: '2025',
    role: 'Backend Developer',
    description:
      'A point-of-sale system backend for a coffee shop, built with Laravel and PostgreSQL. Focuses on inventory management, sales operations, authentication, and reliable data handling.',
    stack: ['Laravel', 'PostgreSQL', 'REST API'],
    highlights: [
      'User authentication with role-based access',
      'CRUD operations with validation and error handling',
      'Inventory management and sales reporting',
    ],
    demo: '',
    repo: 'https://github.com/mengchantrakboth-wq/pos-coffee-backend',
  },
  {
    title: 'Boighor — Online Bookstore',
    category: 'Web Development',
    image: BookStore,
    year: '2025',
    role: 'Frontend Developer',
    description:
      'An online bookstore built with React, Tailwind CSS v4, and React Router. It includes role-based guest, user, and admin experiences covering authentication, cart, favorites, checkout, orders, and profile management. Application state is persisted client-side using React Context and localStorage.',
    stack: [
      'React',
      'Tailwind CSS v4',
      'React Router v6',
      'Context API',
      'localStorage',
    ],
    highlights: [
      'Role-based routing for guests, users, and admins',
      'Authentication, cart, favorites, checkout, and order management',
      'Persistent application state using React Context and localStorage',
      'Protected routes and a dedicated admin dashboard',
    ],
    demo: 'https://book-store-v6df.vercel.app/',
    repo: 'https://github.com/mengchantrakboth-wq/Book-Store-',
  },
  {
    title: 'API Backend for Phone Shop',
    category: 'Backend Development',
    image: BackendphoneShop,
    year: '2026',
    role: 'Backend Developer',
    description:
      'A RESTful API backend for a phone shop, built with Laravel and PostgreSQL. Focuses on clean architecture, scalability, and performance.',
    stack: ['PHP', 'Laravel 10', 'MySQL', 'REST API', 'Docker'],
    highlights: [
      'RESTful API development for phone shop operations',
      'PostgreSQL database integration and data persistence',
      'Docker support for the development environment',
    ],
    demo: '',
    repo: 'https://github.com/mengchantrakboth-wq/api_backend_phoneshop',
  },
  {
    title: 'Coffee Shop',
    category: 'Web Development',
    image: CoffeeShop,
    year: '2025',
    role: 'Frontend Developer',
    description:
      'A coffee shop web application focused on clean architecture and a responsive user interface. Developed to practice authentication, CRUD operations, and database relationships.',
    stack: ['HTML', 'CSS', 'JavaScript'],
    highlights: [
      'User authentication with role-based access',
      'CRUD modules with validation and error handling',
      'Responsive dashboard and public-facing pages',
    ],
    demo: 'https://coffee-store-gold.vercel.app/',
    repo: 'https://github.com/mengchantrakboth-wq/Coffee-Store',
  },
];

const placeholderBg =
  'bg-[radial-gradient(circle_at_75%_25%,var(--thumb-a),transparent_55%),linear-gradient(135deg,var(--thumb-b),var(--thumb-c))]'

const chip =
  'absolute left-4 top-4 rounded-full border border-line-strong bg-chip px-3 py-[5px] font-mono text-[0.78rem] font-medium tracking-[0.05em] text-ink backdrop-blur-[10px]'

const overlayVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { duration: 0.22, ease: 'easeOut' } },
  exit: { opacity: 0, transition: { duration: 0.18, ease: 'easeIn' } },
}

const dialogVariants = {
  hidden: { opacity: 0, y: 28, scale: 0.96 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { type: 'spring', stiffness: 300, damping: 28, mass: 0.9 },
  },
  exit: { opacity: 0, y: 14, scale: 0.98, transition: { duration: 0.16, ease: 'easeIn' } },
}

function ProjectModal({ project, onClose }) {
  const dialogRef = useRef(null)

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') onClose()
    }
    document.addEventListener('keydown', onKey)

    // Lock the page behind the modal without shifting the layout when the
    // scrollbar disappears.
    const { body, documentElement } = document
    const scrollbar = window.innerWidth - documentElement.clientWidth
    const prevOverflow = body.style.overflow
    const prevPaddingRight = body.style.paddingRight
    body.style.overflow = 'hidden'
    if (scrollbar > 0) body.style.paddingRight = `${scrollbar}px`

    const previouslyFocused = document.activeElement
    dialogRef.current?.focus({ preventScroll: true })

    return () => {
      document.removeEventListener('keydown', onKey)
      body.style.overflow = prevOverflow
      body.style.paddingRight = prevPaddingRight
      if (previouslyFocused instanceof HTMLElement) {
        previouslyFocused.focus({ preventScroll: true })
      }
    }
  }, [onClose])

  const goToContact = (e) => {
    e.preventDefault()
    onClose()
    // Let the exit animation finish and the scroll lock release first.
    window.setTimeout(() => {
      const target = document.getElementById('contact')
      if (!target) return
      const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
      target.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth' })
      history.replaceState(null, '', '#contact')
    }, 260)
  }

  return createPortal(
    <motion.div
      className="fixed inset-0 z-[200] grid place-items-center overflow-y-auto overscroll-contain bg-[rgba(4,4,8,0.66)] p-5 backdrop-blur-[8px] max-[620px]:p-3"
      onClick={onClose}
      variants={overlayVariants}
      initial="hidden"
      animate="visible"
      exit="exit"
    >
      <motion.div
        ref={dialogRef}
        tabIndex={-1}
        className="relative max-h-[calc(100vh-40px)] w-[min(880px,100%)] overflow-y-auto rounded-3xl border border-line-strong bg-modal-bg text-ink shadow-[0_40px_90px_-40px_rgba(0,0,0,0.9)] focus:outline-none max-[620px]:max-h-[calc(100vh-24px)] max-[620px]:rounded-[20px]"
        role="dialog"
        aria-modal="true"
        aria-label={project.title}
        onClick={(e) => e.stopPropagation()}
        variants={dialogVariants}
        initial="hidden"
        animate="visible"
        exit="exit"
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
            <h3 className="font-heading text-[clamp(1.4rem,2.6vw,1.8rem)] font-bold leading-[1.1] tracking-[-0.02em] text-ink">{project.title}</h3>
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
              <li key={h} className="flex items-start gap-[11px] text-base leading-[1.5] text-ink">
                <span className="mt-px grid h-[22px] w-[22px] shrink-0 place-items-center rounded-[7px] bg-accent text-on-accent">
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
            <a href="#contact" className={btnGhost} onClick={goToContact}>
              BUILD SOMETHING SIMILAR
            </a>
          </div>
        </div>
      </motion.div>
    </motion.div>,
    document.body,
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
